import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const AZURE_OPENAI_API_KEY = (process.env.AZURE_OPENAI_API_KEY || '').trim();
const AZURE_OPENAI_ENDPOINT = (process.env.AZURE_OPENAI_ENDPOINT || '').trim().replace(/\/+$/, '');
const AZURE_OPENAI_DEPLOYMENT = (process.env.AZURE_OPENAI_DEPLOYMENT || 'gpt-4.1').trim();
const GEMINI_API_KEY = (process.env.GEMINI_API_KEY || '').trim();

if (!((AZURE_OPENAI_API_KEY && AZURE_OPENAI_ENDPOINT) || GEMINI_API_KEY)) {
  console.error('Missing AZURE_OPENAI_API_KEY/AZURE_OPENAI_ENDPOINT or GEMINI_API_KEY environment variable.');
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
const baseTitles = [...blogsTs.matchAll(/title:\s*'([^']+)'/g)].map((m) => m[1]);
const allExistingEnSlugs = [...generated.en.map((p) => p.slug), ...baseEnSlugs];
const allExistingIdSlugs = [...generated.id.map((p) => p.slug), ...baseIdSlugs];
const allExistingTitles = [
  ...generated.en.map((p) => p.title),
  ...generated.id.map((p) => p.title),
  ...baseTitles,
];

const validImages = [
  '/assets/card-hiace-lux.webp',
  '/assets/card-hiace-commuter.webp',
  '/assets/hero-hiace.webp',
  '/assets/card-minibus.webp',
  '/assets/card-bigbus.webp',
  '/assets/hero-premium.webp',
  '/assets/card-innova-zenix.webp',
  '/assets/card-fortuner.webp',
  '/assets/card-luxury-sedan.webp',
  '/assets/hero-bus.webp',
];

const fleetUnits = [
  { id: 0, name: 'Hiace Premio Luxury', slug: 'hiace-premio-luxury' },
  { id: 1, name: 'Hiace Commuter Executive', slug: 'hiace-commuter-executive' },
  { id: 2, name: 'Hiace Premio Standard', slug: 'hiace-premio-standard' },
  { id: 3, name: 'Isuzu Elf Long Giga', slug: 'isuzu-elf-long-giga' },
  { id: 4, name: 'Medium Bus Pariwisata', slug: 'medium-bus-pariwisata' },
  { id: 5, name: 'Big Bus SHD Luxury', slug: 'big-bus-shd-luxury' },
  { id: 6, name: 'Toyota Alphard Transformer', slug: 'toyota-alphard-transformer' },
  { id: 7, name: 'Mercedes-Benz S-Class', slug: 'mercedes-benz-s-class' },
  { id: 8, name: 'Toyota Innova Zenix Hybrid', slug: 'toyota-innova-zenix-hybrid' },
  { id: 9, name: 'Toyota Fortuner GR Sport', slug: 'toyota-fortuner-gr-sport' },
];

const targetLinksEn = [
  '/medan-car-rental (Medan Car Rental with Driver)',
  '/kualanamu-airport-transfer (Kualanamu Airport Transfer)',
  '/medan-to-lake-toba-hiace (Medan to Lake Toba Hiace Charter)',
  '/medan-to-berastagi-hiace (Medan to Berastagi Hiace)',
  '/charter-bus-medan (Charter Bus Medan)',
  '/routes (North Sumatra Routes & Rates)',
  '/fleet/hiace-premio-luxury (Hiace Premio Luxury)',
  '/fleet/toyota-innova-zenix-hybrid (Toyota Innova Zenix Hybrid)',
];

const targetLinksId = [
  '/id/medan-car-rental (Rental Mobil Medan Resmi)',
  '/id/kualanamu-airport-transfer (Antar Jemput Bandara Kualanamu)',
  '/id/medan-to-lake-toba-hiace (Sewa Hiace Medan ke Danau Toba)',
  '/id/medan-to-berastagi-hiace (Sewa Hiace Medan ke Berastagi)',
  '/id/charter-bus-medan (Sewa Bus Pariwisata Medan)',
  '/id/routes (Rute & Tarif Sumatera Utara)',
  '/id/fleet/hiace-premio-luxury (Hiace Premio Luxury)',
  '/id/fleet/toyota-innova-zenix-hybrid (Toyota Innova Zenix Hybrid)',
];

const customTopic = (process.env.CUSTOM_TOPIC || '').trim();

const seoClusters = [
  {
    name: 'Cluster 1: Sewa Hiace Medan & Group Touring (Lake Toba / Berastagi)',
    enKeywords: 'sewa hiace medan, hiace premio luxury medan, lake toba hiace charter, berastagi group van rental',
    idKeywords: 'sewa hiace premio luxury medan, sewa hiace medan ke danau toba, harga sewa hiace medan dengan sopir, rental hiace medan berastagi samosir',
    primaryEnLink: '/medan-to-lake-toba-hiace',
    primaryIdLink: '/id/medan-to-lake-toba-hiace',
    recommendedUnits: 'Hiace Premio Luxury (id:0), Hiace Commuter Executive (id:1), or Big Bus SHD Luxury (id:5)',
  },
  {
    name: 'Cluster 2: Medan Car Rental & Airport Transfer (Malaysia, Singapore & Europe Market)',
    enKeywords: 'medan car rental with english speaking driver, kualanamu airport to lake toba private car, medan private driver malaysia singapore tourists, toyota hiace rental medan airport pickup',
    idKeywords: 'antar jemput bandara kualanamu 24 jam, sewa mobil kualanamu ke medan berastagi, sewa hiace dari bandara kualanamu ke danau toba',
    primaryEnLink: '/medan-car-rental',
    primaryIdLink: '/id/kualanamu-airport-transfer',
    recommendedUnits: 'Hiace Premio Luxury (id:0), Toyota Innova Zenix Hybrid (id:8), or Toyota Alphard Transformer (id:6)',
  },
  {
    name: 'Cluster 3: Rental Mobil Medan (Domestic Family, MPV/SUV, VIP & Corporate)',
    enKeywords: 'medan car rental innova zenix fortuner, vip alphard rental medan corporate, private car with driver medan cbd',
    idKeywords: 'rental mobil medan dengan sopir 24 jam, sewa mobil innova zenix medan, rental mobil mewah alphard medan, sewa mobil medan ke berastagi danau toba',
    primaryEnLink: '/medan-car-rental',
    primaryIdLink: '/id/medan-car-rental',
    recommendedUnits: 'Toyota Innova Zenix Hybrid (id:8), Toyota Fortuner GR Sport (id:9), or Toyota Alphard Transformer (id:6)',
  },
];
const activeCluster = seoClusters[Math.floor(Date.now() / 86400000) % seoClusters.length];

const prompt = `You are the Senior Travel & SEO Editor for Hiace Medan (https://hiacemedan.com/), a chauffeur-driven Toyota Hiace, Innova Zenix, Fortuner, Mini Bus, Big Bus SHD, and Luxury Car (Alphard / Mercedes) charter service in Medan, Kualanamu Airport (KNO), Berastagi, and Lake Toba — serving Indonesia, Malaysia, Singapore, and European travelers.

Today's date: ${today}.
TODAY'S MANDATORY SEO CLUSTER (anti-cannibalization focus):
- Focus: ${activeCluster.name}
- Target EN Long-Tail Keywords: ${activeCluster.enKeywords}
- Target ID Long-Tail Keywords: ${activeCluster.idKeywords}
- Mandatory Primary Pillar Link: EN MUST link to "${activeCluster.primaryEnLink}", ID MUST link to "${activeCluster.primaryIdLink}"
- Preferred Fleet Units for this Cluster: ${activeCluster.recommendedUnits}

${customTopic ? `REQUIRED TOPIC TO WRITE ABOUT: "${customTopic}"\nWrite specifically about this topic in an engaging, authoritative way for travelers & corporate clients.` : `Trending regional headlines for topic inspiration ONLY (blend with TODAY'S MANDATORY SEO CLUSTER; DO NOT copy wording; write 100% original, plagiarism-free content):
${trendingTopics.length ? trendingTopics.map((t, i) => `${i + 1}. ${t}`).join('\n') : '- Lake Toba & Samosir seasonal travel\n- Kualanamu Airport toll road transfers\n- Berastagi weekend family group trips'}`}

Existing slugs (NEVER reuse these slugs; pick 2 for relatedSlugs and 1-2 for section linkToSlug):
EN: ${allExistingEnSlugs.join(', ')}
ID: ${allExistingIdSlugs.join(', ')}

Existing article titles (NEVER duplicate or closely paraphrase any of these titles/angles):
${allExistingTitles.map((t) => `- ${t}`).join('\n')}

Target money pages for contextual HTML backlinks inside section.body:
EN: ${targetLinksEn.join(' | ')}
ID: ${targetLinksId.join(' | ')}

Available images (choose ONE from this exact list):
${validImages.join(', ')}

Available fleet units (choose ONE matching id + name):
${fleetUnits.map((u) => `${u.id}: ${u.name}`).join(', ')}

Return STRICT JSON with two keys: "en" and "id". Each must be an object with:
- "slug": lowercase hyphenated URL slug (unique, 4-8 words, contains primary keyword)
- "title": unique, compelling LONG-TAIL H1 headline (50-70 chars, distinct from all existing titles). ANTI-CANNIBALIZATION: NEVER start with or repeat exact pillar head titles ("Medan Car Rental", "Rental Mobil Medan", "Sewa Hiace Medan", "Sewa Hiace Medan ke Danau Toba"); frame as a specific guide, itinerary, comparison, or story (e.g. "3D2N Lake Toba Family Guide...", "Innova Zenix vs Fortuner for Medan Business..."). English ("en") title MUST be 100% English (never use Indonesian words like "Sewa" or "Mobil" in EN titles).
- "metaTitle": SEO title STRICTLY between 45 and 58 characters (long-tail, NO exact pillar title copy, EN strictly English)
- "metaDesc": SEO meta description STRICTLY between 125 and 152 characters
- "keyword": target long-tail keyword (e.g. "medan car rental ...", "sewa hiace medan ...")
- "category": "Travel Guide" / "Panduan Wisata" or "Storytelling"
- "readTime": "6 min read" / "6 mnt baca"
- "date": "${today}"
- "authorName": "Rizal Nasution" or "Dian Siregar"
- "authorRole": "Senior Route Coordinator, Hiace Medan (9+ yrs)" (or Indonesian equivalent)
- "img": one of the exact validImages paths
- "excerpt": 1-2 sentence summary (120-180 chars)
- "tldr": 45-60 word direct-answer summary optimized for Google Featured Snippets & AI Overviews
- "keyTakeaways": array of 3 concise bullet strings
- "sections": array of 4 rich sections, each with:
  - "heading": question-phrased or keyword-rich H2
  - "body": clean HTML string (120-170 words per section using <p>...</p>, optional <ul><li>...</li></ul>, and <strong>...</strong>). MUST include at least 2 contextual internal <a href="..."> links across the sections pointing to relevant Target money pages above (e.g. <a href="/medan-car-rental">Medan car rental with driver</a> or <a href="/id/medan-to-lake-toba-hiace">sewa Hiace Medan ke Danau Toba</a>). The 4th section MUST end with a natural booking CTA paragraph linking to WhatsApp (<a href="https://wa.me/6282277508804" target="_blank" rel="noopener noreferrer">+62 822-7750-8804</a>) and the recommended fleet or <a href="/routes">routes &amp; rates</a> page.
  - optional "linkToSlug": existing blog slug from the list above
  - optional "linkLabel": anchor label for the related guide card
- "faqs": array of 3 objects { "q", "a" }
- "relatedSlugs": array of 2 existing slugs from the list above
- "recommendedUnitId": number (0-9)
- "recommendedUnitName": matching unit name

Ensure rates match Hiace Medan's real pricing (Hiace Commuter Rp 1.350.000/day, Hiace Premio Standard Rp 1.500.000/day, Hiace Premio Luxury Rp 1.850.000/day, Elf Long Rp 1.600.000/day, Big Bus SHD Rp 3.800.000/day, Alphard Rp 2.900.000/day, Mercedes S-Class Rp 4.500.000/day, Innova Zenix Hybrid Rp 950.000/day, Fortuner GR Sport Rp 1.250.000/day).`;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getCandidateModels() {
  const preferred = [
    process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
    'gemini-3.5-flash',
    'gemini-3-flash-preview',
    'gemini-3-flash',
    'gemini-3.5-pro',
  ];
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${GEMINI_API_KEY}`);
    if (res.ok) {
      const data = await res.json();
      const live = (data.models || [])
        .filter((m) => (m.supportedGenerationMethods || []).includes('generateContent'))
        .map((m) => m.name.replace(/^models\//, ''))
        .filter((name) => /gemini-(3|2\.5)/.test(name) && !/embedding|tts|image|audio|thinking/i.test(name));
      const merged = [...preferred.filter((m) => live.includes(m)), ...live];
      if (merged.length > 0) return Array.from(new Set(merged));
    }
  } catch {
    // fallback to static preferred list
  }
  return Array.from(new Set(preferred));
}

async function callGeminiWithRetry(promptText) {
  const candidateModels = await getCandidateModels();
  console.log('Candidate Gemini models:', candidateModels.join(', '));
  let lastError = '';
  for (const model of candidateModels) {
    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: promptText }] }],
              generationConfig: {
                responseMimeType: 'application/json',
                temperature: 0.75,
              },
            }),
          },
        );
        if (res.ok) {
          console.log(`Gemini succeeded with model=${model} (attempt ${attempt})`);
          return await res.json();
        }
        const errBody = await res.text();
        lastError = `model=${model} status=${res.status}: ${errBody}`;
        console.warn(`Gemini attempt ${attempt} failed (${lastError.slice(0, 180)})`);
        if (res.status === 404 || res.status === 400) break;
      } catch (err) {
        lastError = `model=${model} network error: ${err.message}`;
        console.warn(`Gemini attempt ${attempt} threw: ${err.message}`);
      }
      if (attempt < 4) await sleep(attempt * 10000);
    }
  }
  console.error('All Gemini attempts failed:', lastError);
  process.exit(1);
}

async function callAzureOpenAI(promptText) {
  const deployments = Array.from(new Set([AZURE_OPENAI_DEPLOYMENT, 'gpt-4.1', 'gpt-5']));
  let lastError = '';
  for (const dep of deployments) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const isGpt5 = dep.startsWith('gpt-5');
        const payload = {
          messages: [
            { role: 'system', content: 'You are a Senior Travel & SEO Editor. Always respond with valid JSON matching the user schema.' },
            { role: 'user', content: promptText },
          ],
          response_format: { type: 'json_object' },
          ...(isGpt5 ? { max_completion_tokens: 4500 } : { temperature: 0.75, max_tokens: 4500 }),
        };
        const res = await fetch(
          `${AZURE_OPENAI_ENDPOINT}/openai/deployments/${dep}/chat/completions?api-version=2024-10-21`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'api-key': AZURE_OPENAI_API_KEY,
            },
            body: JSON.stringify(payload),
          },
        );
        if (res.ok) {
          const data = await res.json();
          const content = data?.choices?.[0]?.message?.content;
          if (content) {
            console.log(`Azure OpenAI succeeded with deployment=${dep} (attempt ${attempt})`);
            return content;
          }
          lastError = `deployment=${dep} empty content`;
        } else {
          const errBody = await res.text();
          lastError = `deployment=${dep} status=${res.status}: ${errBody}`;
          console.warn(`Azure OpenAI attempt ${attempt} failed (${lastError.slice(0, 180)})`);
          if (res.status === 404 || res.status === 400) break;
        }
      } catch (err) {
        lastError = `deployment=${dep} network error: ${err.message}`;
        console.warn(`Azure OpenAI attempt ${attempt} threw: ${err.message}`);
      }
      if (attempt < 3) await sleep(attempt * 5000);
    }
  }
  throw new Error(`All Azure OpenAI attempts failed: ${lastError}`);
}

function normalizeWords(str) {
  return new Set(
    String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 2),
  );
}

function isCannibalizingTitle(title, lang) {
  const lower = String(title || '').toLowerCase().trim();
  const bannedExact = ['medan car rental', 'rental mobil medan', 'sewa hiace medan', 'sewa hiace medan ke danau toba'];
  if (bannedExact.some((b) => lower === b || lower.startsWith(b + ':') || lower.startsWith(b + ' —'))) return true;
  if (lang === 'en' && /\b(sewa|mobil|danau|bandara|sopir)\b/.test(lower)) return true;
  return false;
}

function isNearDuplicateTitle(newTitle) {
  const newSet = normalizeWords(newTitle);
  if (newSet.size === 0) return false;
  return allExistingTitles.some((oldTitle) => {
    const oldSet = normalizeWords(oldTitle);
    const inter = [...newSet].filter((w) => oldSet.has(w)).length;
    const union = new Set([...newSet, ...oldSet]).size;
    return union > 0 && inter / union >= 0.55;
  });
}

let parsed = null;
let currentPrompt = prompt;
for (let titleTry = 1; titleTry <= 3; titleTry++) {
  let rawText = '';
  if (AZURE_OPENAI_API_KEY && AZURE_OPENAI_ENDPOINT) {
    try {
      rawText = await callAzureOpenAI(currentPrompt);
    } catch (err) {
      console.warn(err.message);
      if (!GEMINI_API_KEY) process.exit(1);
    }
  }

  if (!rawText && GEMINI_API_KEY) {
    const geminiData = await callGeminiWithRetry(currentPrompt);
    rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || '';
  }

  if (!rawText) {
    console.error('Empty AI response.');
    process.exit(1);
  }

  const cleanedRaw = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const candidate = JSON.parse(cleanedRaw);
  if (!candidate?.en?.slug || !candidate?.id?.slug) {
    console.error('Invalid generated blog JSON structure:', cleanedRaw.slice(0, 300));
    process.exit(1);
  }

  if (
    !isNearDuplicateTitle(candidate.en.title) &&
    !isNearDuplicateTitle(candidate.id.title) &&
    !isCannibalizingTitle(candidate.en.title, 'en') &&
    !isCannibalizingTitle(candidate.id.title, 'id')
  ) {
    parsed = candidate;
    break;
  }

  console.warn(`Attempt ${titleTry} title too similar ("${candidate.en.title}" / "${candidate.id.title}"). Regenerating with fresh angle...`);
  currentPrompt = `${prompt}\n\nREJECTED DUPLICATE TITLES FROM PREVIOUS ATTEMPT (DO NOT USE SIMILAR WORDS): "${candidate.en.title}" | "${candidate.id.title}". Choose a completely fresh destination, audience (e.g. corporate retreat, wedding VIP, Malaysia/Singapore family, airport midnight arrival), or storytelling angle!`;
}

if (!parsed) {
  console.error('Generated title too similar to an existing article after 3 attempts.');
  process.exit(1);
}

function pickLeastUsedImage() {
  const counts = new Map(validImages.map((img) => [img, 0]));
  for (const p of [...generated.en, ...generated.id]) {
    if (counts.has(p.img)) counts.set(p.img, (counts.get(p.img) || 0) + 1);
  }
  const recent = new Set([...generated.en.slice(0, 3).map((p) => p.img)]);
  const sorted = [...counts.entries()].sort((a, b) => a[1] - b[1]);
  const nonRecent = sorted.find(([img]) => !recent.has(img));
  return (nonRecent || sorted[0])[0];
}

async function generateUniqueBlogImage(slug, title, keyword) {
  if (GEMINI_API_KEY) {
    const imagePrompt = `Editorial luxury travel photography in North Sumatra Indonesia for "${title}" (${keyword}): scenic golden hour road near Lake Toba or Medan with a clean white modern executive van, warm natural light, photorealistic, no text or watermark.`;
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            instances: [{ prompt: imagePrompt }],
            parameters: { sampleCount: 1, aspectRatio: '16:9' },
          }),
        },
      );
      if (res.ok) {
        const data = await res.json();
        const b64 = data?.predictions?.[0]?.bytesBase64Encoded;
        if (b64) {
          const filename = `blog-${slug}.png`;
          fs.writeFileSync(path.join(rootDir, 'public/assets', filename), Buffer.from(b64, 'base64'));
          console.log(`Generated unique Imagen cover: /assets/${filename}`);
          return `/assets/${filename}`;
        }
      }
    } catch {
      // fallback silently to least-used photo
    }
  }
  return pickLeastUsedImage();
}

const nowIso = new Date().toISOString();
const uniqueImg = await generateUniqueBlogImage(parsed.en.slug, parsed.en.title, parsed.en.keyword || '');

// Enforce strict SEOquake bounds, target money-page backlinks, WhatsApp CTA & safe defaults
for (const [lang, post] of [['en', parsed.en], ['id', parsed.id]]) {
  post.date = today;
  post.createdAt = nowIso;
  post.img = uniqueImg;
  if (post.metaTitle.length > 60) post.metaTitle = post.metaTitle.slice(0, 57).trim();
  if (post.metaDesc.length > 155) post.metaDesc = post.metaDesc.slice(0, 152).trim() + '...';

  const matchedUnit = fleetUnits.find((u) => u.id === Number(post.recommendedUnitId)) || fleetUnits[0];
  post.recommendedUnitId = matchedUnit.id;
  post.recommendedUnitName = matchedUnit.name;

  const validPool = lang === 'en' ? allExistingEnSlugs : allExistingIdSlugs;
  post.relatedSlugs = (post.relatedSlugs || []).filter((s) => validPool.includes(s)).slice(0, 2);
  if (post.relatedSlugs.length === 0) post.relatedSlugs = validPool.slice(0, 2);
  for (const sec of post.sections || []) {
    if (sec.linkToSlug && !validPool.includes(sec.linkToSlug)) {
      delete sec.linkToSlug;
      delete sec.linkLabel;
    }
  }

  // Guarantee contextual backlinks to target money pages + WhatsApp CTA
  if (Array.isArray(post.sections) && post.sections.length > 0) {
    const allBody = post.sections.map((s) => s.body || '').join(' ');
    const hasMoneyLink = /href="\/(id\/)?(medan-car-rental|kualanamu-airport-transfer|medan-to-lake-toba-hiace|medan-to-berastagi-hiace|charter-bus-medan|routes|fleet\/)/.test(allBody);
    const hasWaCta = /wa\.me\/6282277508804/.test(allBody);
    const lastSec = post.sections[post.sections.length - 1];
    const p = lang === 'en' ? '' : '/id';
    if (!hasMoneyLink) {
      const linkHtml =
        lang === 'en'
          ? `<p>Explore our <a href="/medan-car-rental">Medan car rental with driver</a> options, compare <a href="/routes">North Sumatra routes &amp; rates</a>, or inspect the <a href="/fleet/${matchedUnit.slug}">${matchedUnit.name}</a> before your trip.</p>`
          : `<p>Lihat layanan <a href="/id/medan-car-rental">rental mobil Medan resmi</a>, cek <a href="/id/routes">daftar rute &amp; tarif Sumatera Utara</a>, atau lihat detail armada <a href="/id/fleet/${matchedUnit.slug}">${matchedUnit.name}</a> sebelum berangkat.</p>`;
      lastSec.body = `${lastSec.body}\n${linkHtml}`;
    }
    if (!hasWaCta) {
      const ctaHtml =
        lang === 'en'
          ? `<p><strong>Ready to lock in your vehicle?</strong> Message our 24/7 dispatch team on <a href="https://wa.me/6282277508804" target="_blank" rel="noopener noreferrer">WhatsApp (+62 822-7750-8804)</a> or view <a href="${p || ''}/medan-to-lake-toba-hiace">Lake Toba Hiace charter packages</a> for instant confirmation.</p>`
          : `<p><strong>Siap kunci jadwal armada?</strong> Hubungi tim kami 24/7 melalui <a href="https://wa.me/6282277508804" target="_blank" rel="noopener noreferrer">WhatsApp (+62 822-7750-8804)</a> atau cek <a href="/id/medan-to-lake-toba-hiace">paket sewa Hiace Medan ke Danau Toba</a> untuk konfirmasi instan.</p>`;
      lastSec.body = `${lastSec.body}\n${ctaHtml}`;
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
