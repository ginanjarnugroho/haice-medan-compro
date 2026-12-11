import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error('Missing GEMINI_API_KEY environment variable.');
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);

async function fetchRssHeadlines(url) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'HiaceMedanEditorialBot/1.0' } });
    if (!res.ok) return [];
    const xml = await res.text();
    const titles = [...xml.matchAll(/<item>[\s\S]*?<title>(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?<\/title>/g)]
      .map((m) => m[1].replace(/\s+-\s+[^-]+$/, '').trim())
      .filter(Boolean);
    return titles.slice(0, 6);
  } catch {
    return [];
  }
}

// 1. Discover current hyped travel/transport topics in North Sumatra & Medan
const idTrends = await fetchRssHeadlines(
  'https://news.google.com/rss/search?q=Danau+Toba+OR+Berastagi+OR+Kualanamu+OR+Wisata+Sumut+OR+Sewa+Hiace+Medan&hl=id&gl=ID&ceid=ID:id',
);
const enTrends = await fetchRssHeadlines(
  'https://news.google.com/rss/search?q=Lake+Toba+OR+Medan+travel+OR+Kualanamu+airport+OR+Berastagi&hl=en-US&gl=US&ceid=US:en',
);
const trendingTopics = [...idTrends, ...enTrends];

// 2. Load existing slugs so we never duplicate a topic or break internal links
const blogsTs = fs.readFileSync(path.join(rootDir, 'src/data/blogs.ts'), 'utf-8');
const generatedPath = path.join(rootDir, 'src/data/generated-blogs.json');
const generated = JSON.parse(fs.readFileSync(generatedPath, 'utf-8'));

const baseEnSlugs = [...blogsTs.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]).slice(0, 10);
const baseIdSlugs = [...blogsTs.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]).slice(10, 20);
const allExistingEnSlugs = [...generated.en.map((p) => p.slug), ...baseEnSlugs];
const allExistingIdSlugs = [...generated.id.map((p) => p.slug), ...baseIdSlugs];

const validImages = [
  '/assets/card-hiace-lux.webp',
  '/assets/card-hiace-commuter.webp',
  '/assets/hero-hiace.webp',
  '/assets/card-bigbus.webp',
  '/assets/hero-premium.webp',
];

const fleetUnits = [
  { id: 0, name: 'Hiace Premio Luxury' },
  { id: 1, name: 'Hiace Commuter Executive' },
  { id: 2, name: 'Hiace Premio Standard' },
  { id: 3, name: 'Isuzu Elf Long Giga' },
  { id: 4, name: 'Medium Bus Pariwisata' },
  { id: 5, name: 'Big Bus SHD Luxury' },
  { id: 6, name: 'Toyota Alphard Transformer' },
  { id: 7, name: 'Mercedes-Benz S-Class' },
];

const customTopic = (process.env.CUSTOM_TOPIC || '').trim();

const prompt = `You are the Senior Travel Editor for Hiace Medan (https://hiacemedan.com/), a chauffeur-driven Toyota Hiace, Mini Bus, Big Bus SHD, and Luxury Car (Alphard / Mercedes) charter service in Medan, Kualanamu Airport (KNO), Berastagi, and Lake Toba.

Today's date: ${today}.
${customTopic ? `REQUIRED TOPIC TO WRITE ABOUT: "${customTopic}"\nWrite specifically about this topic in an engaging, authoritative way for travelers & corporate clients.` : `Trending regional headlines for topic inspiration ONLY (DO NOT copy wording; write 100% original, plagiarism-free content):
${trendingTopics.length ? trendingTopics.map((t, i) => `${i + 1}. ${t}`).join('\n') : '- Lake Toba & Samosir seasonal travel\n- Kualanamu Airport toll road transfers\n- Berastagi weekend family group trips'}`}

Existing English slugs (avoid repeating these topics; pick 2 for relatedSlugs and 1-2 for section linkToSlug):
${allExistingEnSlugs.join(', ')}

Existing Indonesian slugs (avoid repeating these topics; pick 2 for relatedSlugs and 1-2 for section linkToSlug):
${allExistingIdSlugs.join(', ')}

Available images (choose ONE from this exact list):
${validImages.join(', ')}

Available fleet units (choose ONE matching id + name):
${fleetUnits.map((u) => `${u.id}: ${u.name}`).join(', ')}

Return STRICT JSON with two keys: "en" and "id". Each must be an object with:
- "slug": lowercase hyphenated URL slug (unique, 4-8 words)
- "title": engaging H1 headline
- "metaTitle": SEO title STRICTLY between 42 and 58 characters
- "metaDesc": SEO meta description STRICTLY between 120 and 152 characters
- "keyword": target long-tail keyword
- "category": e.g. "Travel Guide" / "Panduan Wisata" or "Storytelling"
- "readTime": "6 min read" / "6 mnt baca"
- "date": "${today}"
- "authorName": "Rizal Nasution" or "Dian Siregar"
- "authorRole": "Senior Route Coordinator, Hiace Medan (9+ yrs)" (or Indonesian equivalent)
- "img": one of the exact validImages paths
- "excerpt": 1-2 sentence summary (120-180 chars)
- "tldr": 45-60 word direct-answer summary optimized for Google Featured Snippets & AI Overviews
- "keyTakeaways": array of 3 concise bullet strings
- "sections": array of 4 rich sections, each with { "heading" (question-phrased H2 where natural), "body" (100-150 words of original, factual North Sumatra road/travel advice or vivid storytelling), optional "linkToSlug" (must be an existing slug from the list above), optional "linkLabel" }
- "faqs": array of 2 objects { "q", "a" }
- "relatedSlugs": array of 2 existing slugs from the list above
- "recommendedUnitId": number (0-7)
- "recommendedUnitName": matching unit name

Ensure rates match Hiace Medan's real pricing (Hiace Commuter Rp 1.350.000/day, Hiace Premio Standard Rp 1.500.000/day, Hiace Premio Luxury Rp 1.850.000/day, Elf Long Rp 1.600.000/day, Big Bus SHD Rp 3.800.000/day, Alphard Rp 2.900.000/day).`;

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const geminiRes = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.75,
      },
    }),
  },
);

if (!geminiRes.ok) {
  console.error('Gemini API error:', geminiRes.status, await geminiRes.text());
  process.exit(1);
}

const geminiData = await geminiRes.json();
const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;
if (!rawText) {
  console.error('Empty Gemini response:', JSON.stringify(geminiData));
  process.exit(1);
}

const parsed = JSON.parse(rawText);
if (!parsed?.en?.slug || !parsed?.id?.slug) {
  console.error('Invalid generated blog JSON structure.');
  process.exit(1);
}

// Enforce strict SEOquake bounds & safe defaults
for (const [lang, post] of [['en', parsed.en], ['id', parsed.id]]) {
  post.date = today;
  if (!validImages.includes(post.img)) post.img = validImages[0];
  if (post.metaTitle.length > 60) post.metaTitle = post.metaTitle.slice(0, 57).trim();
  if (post.metaDesc.length > 155) post.metaDesc = post.metaDesc.slice(0, 152).trim() + '...';
  const validPool = lang === 'en' ? allExistingEnSlugs : allExistingIdSlugs;
  post.relatedSlugs = (post.relatedSlugs || []).filter((s) => validPool.includes(s)).slice(0, 2);
  if (post.relatedSlugs.length === 0) post.relatedSlugs = validPool.slice(0, 2);
  for (const sec of post.sections || []) {
    if (sec.linkToSlug && !validPool.includes(sec.linkToSlug)) {
      delete sec.linkToSlug;
      delete sec.linkLabel;
    }
  }
}

if (allExistingEnSlugs.includes(parsed.en.slug)) {
  parsed.en.slug = `${parsed.en.slug}-${today}`;
}
if (allExistingIdSlugs.includes(parsed.id.slug)) {
  parsed.id.slug = `${parsed.id.slug}-${today}`;
}

generated.en.unshift(parsed.en);
generated.id.unshift(parsed.id);
fs.writeFileSync(generatedPath, JSON.stringify(generated, null, 2) + '\n', 'utf-8');

// 3. Update public/sitemap.xml
const sitemapPath = path.join(rootDir, 'public/sitemap.xml');
let sitemap = fs.readFileSync(sitemapPath, 'utf-8');
const enUrl = `https://hiacemedan.com/blog/${parsed.en.slug}`;
const idUrl = `https://hiacemedan.com/id/blog/${parsed.id.slug}`;
const newEntries = `
  <!-- Auto-generated Daily Blog (${today}) -->
  <url>
    <loc>${enUrl}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.85</priority>
  </url>
  <url>
    <loc>${idUrl}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="id" href="${idUrl}" />
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;
sitemap = sitemap.replace('</urlset>', newEntries);
fs.writeFileSync(sitemapPath, sitemap, 'utf-8');

// 4. Update public/llms.txt with proper Markdown links (llmstxt.org compliant)
const llmsPath = path.join(rootDir, 'public/llms.txt');
const llms = fs.readFileSync(llmsPath, 'utf-8');
fs.writeFileSync(
  llmsPath,
  llms.trimEnd() + `\n- [${parsed.en.title}](${enUrl}): ${parsed.en.metaDesc}\n- [${parsed.id.title}](${idUrl}): ${parsed.id.metaDesc}\n`,
  'utf-8',
);

console.log(`Generated daily bilingual blog:\n  EN: ${enUrl}\n  ID: ${idUrl}`);
