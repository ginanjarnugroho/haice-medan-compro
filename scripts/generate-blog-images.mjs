import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const assetsDir = path.join(rootDir, 'public', 'assets');
const schedPath = path.join(rootDir, 'src', 'data', 'scheduled-blogs.json');

const API_KEY = process.env.AZURE_OPENAI_API_KEY_IMAGE || process.env.AZURE_OPENAI_API_KEY;
const ENDPOINT = (
  process.env.AZURE_OPENAI_ENDPOINT ||
  'https://mka-mlj3rv8h-swedencentral.cognitiveservices.azure.com'
).replace(/\/+$/, '');
const DEPLOYMENT = process.env.AZURE_OPENAI_IMAGE_DEPLOYMENT || 'gpt-image-2';
const API_VERSION = process.env.AZURE_OPENAI_API_VERSION || '2025-04-01-preview';

if (!API_KEY) {
  console.error('Missing AZURE_OPENAI_API_KEY_IMAGE environment variable.');
  process.exit(1);
}

const IMAGE_TARGETS = [
  {
    publishDate: '2027-01-05',
    filename: 'blog-hotel-medan-city.webp',
    prompt:
      'Editorial travel photograph of a modern upscale hotel entrance and city skyline in Medan, North Sumatra at golden dusk, with a sleek black executive MPV parked cleanly at the drop-off lobby. Warm, inviting, photorealistic, no text or watermarks.',
  },
  {
    publishDate: '2027-01-06',
    filename: 'blog-berastagi-highland-resort.webp',
    prompt:
      'Editorial travel photograph of a misty pine highland resort and cozy wooden villas in Berastagi, North Sumatra with Mount Sibayak volcano visible in the background at crisp sunrise. Lush greenery, photorealistic, no text or watermarks.',
  },
  {
    publishDate: '2027-01-07',
    filename: 'blog-lake-toba-samosir-resort.webp',
    prompt:
      'Editorial travel photograph of calm blue Lake Toba and lush green Samosir Island hills with lakeside traditional-modern Batak-roofed resort cottages under bright morning sunlight. Photorealistic, no text or watermarks.',
  },
  {
    publishDate: '2027-01-08',
    filename: 'blog-medan-culinary-guide.webp',
    prompt:
      'Editorial food photograph of a warm wooden dining table in Medan featuring golden honeycomb Bika Ambon cake, a bowl of aromatic yellow Soto Medan with herbs, and fresh Medan durian segments, soft natural daylight, appetizing, photorealistic, no text or watermarks.',
  },
  {
    publishDate: '2027-01-09',
    filename: 'blog-medan-toba-itinerary.webp',
    prompt:
      'Editorial travel photograph of a scenic mountain highway viewpoint overlooking the dramatic Lake Toba caldera in North Sumatra with a clean white Toyota Hiace Premio touring van parked safely on the overlook shoulder, clear blue sky, photorealistic, no text or watermarks.',
  },
];

async function generateImage(prompt) {
  const url = `${ENDPOINT}/openai/deployments/${encodeURIComponent(DEPLOYMENT)}/images/generations?api-version=${encodeURIComponent(API_VERSION)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': API_KEY,
    },
    body: JSON.stringify({
      prompt,
      n: 1,
      size: '1536x1024',
      quality: 'medium',
      output_format: 'png',
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Azure OpenAI HTTP ${res.status}: ${errText}`);
  }

  const data = await res.json();
  const item = data?.data?.[0];
  if (item?.b64_json) {
    return Buffer.from(item.b64_json, 'base64');
  }
  if (item?.url) {
    const imgRes = await fetch(item.url);
    if (!imgRes.ok) throw new Error(`Failed downloading image URL: ${imgRes.status}`);
    return Buffer.from(await imgRes.arrayBuffer());
  }
  throw new Error(`Unexpected response payload: ${JSON.stringify(data).slice(0, 300)}`);
}

async function main() {
  fs.mkdirSync(assetsDir, { recursive: true });
  const sched = JSON.parse(fs.readFileSync(schedPath, 'utf-8'));
  let updated = false;

  for (const target of IMAGE_TARGETS) {
    const outPath = path.join(assetsDir, target.filename);
    const publicPath = `/assets/${target.filename}`;

    if (!fs.existsSync(outPath)) {
      console.log(`Generating ${target.filename} for ${target.publishDate}...`);
      const buf = await generateImage(target.prompt);
      const tmpPng = `${outPath}.tmp.png`;
      fs.writeFileSync(tmpPng, buf);
      try {
        execFileSync('ffmpeg', ['-y', '-i', tmpPng, '-c:v', 'libwebp', '-quality', '82', outPath], {
          stdio: 'pipe',
        });
      } finally {
        if (fs.existsSync(tmpPng)) fs.unlinkSync(tmpPng);
      }
      const webpSize = fs.statSync(outPath).size;
      console.log(`Saved ${outPath} (${webpSize} bytes)`);
    } else {
      console.log(`Skipping ${target.filename} (already exists).`);
    }

    const entry = sched.find((s) => s.publishDate === target.publishDate);
    if (entry) {
      for (const lang of ['en', 'id']) {
        if (entry[lang] && entry[lang].img !== publicPath) {
          entry[lang].img = publicPath;
          updated = true;
        }
      }
    }
  }

  if (updated) {
    fs.writeFileSync(schedPath, JSON.stringify(sched, null, 2) + '\n', 'utf-8');
    console.log('Updated src/data/scheduled-blogs.json image paths.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
