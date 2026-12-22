import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const staticDir = path.resolve(__dirname, '../dist/static');

/**
 * Locked SEO structure for core & money pillar URLs (EN + ID).
 * Do NOT change these Titles, H1s, or URLs without explicit owner approval,
 * so Google can consolidate and lock ranking authority.
 */
const LOCKED_PAGES = {
  'index.html': {
    title: 'Hiace Rental Medan & Luxury Van Charter | Hiace Medan',
    h1: 'RENT HIACE MEDAN — Luxury Van &amp; Car Rental',
  },
  'id.html': {
    title: 'Sewa Hiace Medan & Bus Pariwisata Resmi | Hiace Medan',
    h1: 'SEWA HIACE MEDAN — Rental Mobil &amp; Bus Wisata',
  },
  'medan-car-rental.html': {
    title: 'Medan Car Rental with English Driver 24/7 | Hiace Medan',
    h1: 'Medan Car Rental with Private Chauffeur',
  },
  'id/medan-car-rental.html': {
    title: 'Rental Mobil Medan Dengan Sopir 24 Jam | Hiace Medan',
    h1: 'Rental Mobil Medan Dengan Sopir Resmi',
  },
  'kualanamu-airport-transfer.html': {
    title: 'Kualanamu Airport (KNO) Hiace Transfer 24/7 | Hiace Medan',
    h1: 'Kualanamu Airport (KNO) Hiace Transfer',
  },
  'id/kualanamu-airport-transfer.html': {
    title: 'Sewa Hiace Bandara Kualanamu (KNO) 24 Jam | Hiace Medan',
    h1: 'Sewa Hiace Bandara Kualanamu (KNO)',
  },
  'medan-to-lake-toba-hiace.html': {
    title: 'Medan to Lake Toba Hiace Charter & Tour 3D2N | Hiace Medan',
    h1: 'Medan to Lake Toba Hiace Charter',
  },
  'id/medan-to-lake-toba-hiace.html': {
    title: 'Sewa Hiace Medan ke Danau Toba & Samosir | Hiace Medan',
    h1: 'Sewa Hiace Medan ke Danau Toba',
  },
  'medan-to-berastagi-hiace.html': {
    title: 'Medan to Berastagi Hiace & Mini Bus Charter | Hiace Medan',
    h1: 'Medan to Berastagi Hiace &amp; Elf Rental',
  },
  'id/medan-to-berastagi-hiace.html': {
    title: 'Sewa Hiace & Elf Medan ke Berastagi Nyaman | Hiace Medan',
    h1: 'Sewa Hiace Medan ke Berastagi',
  },
  'charter-bus-medan.html': {
    title: 'Tour Bus SHD & Group Bus Rental in Medan | Hiace Medan',
    h1: 'Tour Bus SHD &amp; Group Charter Medan',
  },
  'id/charter-bus-medan.html': {
    title: 'Sewa Bus Pariwisata SHD & Medium Bus Medan | Hiace Medan',
    h1: 'Sewa Bus Pariwisata SHD &amp; Grup Medan',
  },
  'about.html': {
    title: 'About PT. INDONESIA TOUR CONNECT | Hiace Medan — Medan &',
    h1: 'About Hiace Medan',
  },
  'id/about.html': {
    title: 'Tentang Kami — PT. INDONESIA TOUR CONNECT | Hiace Medan',
    h1: 'Tentang Hiace Medan',
  },
  'routes.html': {
    title: 'Medan, Kualanamu & Lake Toba Routes Rates | Hiace Medan',
    h1: 'Popular Medan &amp; Lake Toba Routes',
  },
  'id/routes.html': {
    title: 'Rute & Tarif Wisata Medan, KNO, Danau Toba | Hiace Medan',
    h1: 'Rute Populer Medan &amp; Danau Toba',
  },
  'contact.html': {
    title: 'Contact Medan Dispatch & 24/7 WhatsApp | Hiace Medan',
    h1: 'Contact Hiace Medan',
  },
  'id/contact.html': {
    title: 'Kontak Garasi Medan & WhatsApp 24 Jam | Hiace Medan',
    h1: 'Hubungi Hiace Medan',
  },
};

const errors = [];

for (const [relPath, expected] of Object.entries(LOCKED_PAGES)) {
  const fullPath = path.join(staticDir, relPath);
  if (!fs.existsSync(fullPath)) {
    errors.push(`MISSING URL FILE: ${relPath}`);
    continue;
  }
  const html = fs.readFileSync(fullPath, 'utf-8');
  const title = (html.match(/<title>(.*?)<\/title>/) || [])[1] || '';
  const h1 = ((html.match(/<h1[^>]*>(.*?)<\/h1>/) || [])[1] || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (title !== expected.title) {
    errors.push(`TITLE CHANGED on ${relPath}:\n  expected: "${expected.title}"\n  actual:   "${title}"`);
  }
  if (h1 !== expected.h1) {
    errors.push(`H1 CHANGED on ${relPath}:\n  expected: "${expected.h1}"\n  actual:   "${h1}"`);
  }
}

// Anti-cannibalization guard for all blog titles & metaTitles (existing + scheduled)
const FORBIDDEN_BLOG_MONEY_KEYWORDS = [
  'sewa hiace medan',
  'hiace rental medan',
  'rental mobil medan',
  'medan car rental',
  'kualanamu airport transfer',
  'sewa bus pariwisata medan',
];

function checkBlogTitleCannibalization(sourceLabel, slug, title, metaTitle) {
  const haystack = `${title || ''} || ${metaTitle || ''}`.toLowerCase();
  for (const kw of FORBIDDEN_BLOG_MONEY_KEYWORDS) {
    if (haystack.includes(kw)) {
      errors.push(
        `BLOG CANNIBALIZATION in ${sourceLabel} (${slug}): Title/metaTitle contains locked money keyword "${kw}"`,
      );
    }
  }
}

const genBlogsPath = path.resolve(__dirname, '../src/data/generated-blogs.json');
if (fs.existsSync(genBlogsPath)) {
  const gen = JSON.parse(fs.readFileSync(genBlogsPath, 'utf-8'));
  for (const lang of ['en', 'id']) {
    for (const post of gen[lang] || []) {
      checkBlogTitleCannibalization(`generated-blogs.json[${lang}]`, post.slug, post.title, post.metaTitle);
    }
  }
}

const schedBlogsPath = path.resolve(__dirname, '../src/data/scheduled-blogs.json');
if (fs.existsSync(schedBlogsPath)) {
  const sched = JSON.parse(fs.readFileSync(schedBlogsPath, 'utf-8'));
  for (const item of sched) {
    for (const lang of ['en', 'id']) {
      if (item[lang]) {
        checkBlogTitleCannibalization(`scheduled-blogs.json[${lang}]`, item[lang].slug, item[lang].title, item[lang].metaTitle);
      }
    }
  }
}

const staticBlogsPath = path.resolve(__dirname, '../src/data/blogs.ts');
if (fs.existsSync(staticBlogsPath)) {
  const ts = fs.readFileSync(staticBlogsPath, 'utf-8');
  const matches = [...ts.matchAll(/slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?metaTitle:\s*'([^']+)'/g)];
  for (const m of matches) {
    checkBlogTitleCannibalization('blogs.ts', m[1], m[2], m[3]);
  }
}

if (errors.length > 0) {
  console.error('SEO LOCK VIOLATION DETECTED:\n' + errors.join('\n'));
  process.exit(1);
}

console.log(`SEO lock verified: ${Object.keys(LOCKED_PAGES).length} core & pillar URLs match locked Title + H1, and 0 blog cannibalization issues.`);
