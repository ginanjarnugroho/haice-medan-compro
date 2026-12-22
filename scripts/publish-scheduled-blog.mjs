import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const scheduledPath = path.join(rootDir, 'src/data/scheduled-blogs.json');
const generatedPath = path.join(rootDir, 'src/data/generated-blogs.json');
const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
const llmsPath = path.join(rootDir, 'public/llms.txt');

function setGithubOutput(key, value) {
  const outFile = process.env.GITHUB_OUTPUT;
  if (!outFile) return;
  fs.appendFileSync(outFile, `${key}=${value}\n`, 'utf-8');
}

function toAsciiForLlms(text) {
  return String(text || '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u00b7/g, '|')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\u2026/g, '...');
}

const todayWib = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Jakarta',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date());

const forceNext = process.env.FORCE_NEXT === '1' || process.env.FORCE_NEXT === 'true';

const scheduled = JSON.parse(fs.readFileSync(scheduledPath, 'utf-8'));
const generated = JSON.parse(fs.readFileSync(generatedPath, 'utf-8'));

const existingEnSlugs = new Set((generated.en || []).map((p) => p.slug));
const existingIdSlugs = new Set((generated.id || []).map((p) => p.slug));

const nextItem = scheduled.find((item) => {
  const alreadyPublished =
    existingEnSlugs.has(item.en.slug) || existingIdSlugs.has(item.id.slug);
  if (alreadyPublished) return false;
  return forceNext || item.publishDate <= todayWib;
});

if (!nextItem) {
  setGithubOutput('published', 'false');
  console.log(`NO_SCHEDULED_BLOG_DUE (todayWib=${todayWib})`);
  process.exit(0);
}

// Anti-cannibalization & homepage-link guard before publishing
const FORBIDDEN_MONEY_KEYWORDS = [
  'sewa hiace medan',
  'hiace rental medan',
  'rental mobil medan',
  'medan car rental',
  'kualanamu airport transfer',
  'sewa bus pariwisata medan',
];
for (const [lang, post] of [
  ['en', nextItem.en],
  ['id', nextItem.id],
]) {
  const titleText = `${post.title || ''} || ${post.metaTitle || ''}`.toLowerCase();
  for (const kw of FORBIDDEN_MONEY_KEYWORDS) {
    if (titleText.includes(kw)) {
      console.error(`BLOCKED: Scheduled ${lang} blog "${post.slug}" contains money keyword "${kw}" in title/metaTitle.`);
      process.exit(1);
    }
  }
  const homePath = lang === 'en' ? '/' : '/id';
  const body = (post.sections || []).map((s) => s.body || '').join(' ');
  if (!body.includes(`href="${homePath}"`) && !body.includes(`href='${homePath}'`)) {
    console.error(`BLOCKED: Scheduled ${lang} blog "${post.slug}" is missing a homepage link to ${homePath}.`);
    process.exit(1);
  }
}

const nowIso = new Date().toISOString();
const enPost = {
  ...nextItem.en,
  date: todayWib,
  createdAt: nowIso,
};
const idPost = {
  ...nextItem.id,
  date: todayWib,
  createdAt: nowIso,
};

generated.en.unshift(enPost);
generated.id.unshift(idPost);
fs.writeFileSync(generatedPath, JSON.stringify(generated, null, 2) + '\n', 'utf-8');

const enUrl = `https://hiacemedan.com/blog/${enPost.slug}`;
const idUrl = `https://hiacemedan.com/id/blog/${idPost.slug}`;

let sitemap = fs.readFileSync(sitemapPath, 'utf-8');
const newEntries = `
  <!-- Scheduled Daily Blog (${todayWib}) -->
  <url>
    <loc>${enUrl}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />
    <lastmod>${todayWib}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>${idUrl}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />
    <lastmod>${todayWib}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
sitemap = sitemap.replace('</urlset>', newEntries);
fs.writeFileSync(sitemapPath, sitemap, 'utf-8');

const llms = fs.readFileSync(llmsPath, 'utf-8');
const llmsLines =
  `\n- [${toAsciiForLlms(enPost.title)}](${enUrl}): ${toAsciiForLlms(enPost.metaDesc)}` +
  `\n- [${toAsciiForLlms(idPost.title)}](${idUrl}): ${toAsciiForLlms(idPost.metaDesc)}\n`;
fs.writeFileSync(llmsPath, llms.trimEnd() + llmsLines, 'utf-8');

setGithubOutput('published', 'true');
setGithubOutput('en_slug', enPost.slug);
setGithubOutput('id_slug', idPost.slug);

console.log(`PUBLISHED:${enPost.slug}|${idPost.slug}`);
