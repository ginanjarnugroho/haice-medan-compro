import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const HOST = 'hiacemedan.com';
const KEY = '8f4e2a9c1b7d4e6a9c3f5b2d8a1e7c40';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemap = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf-8');
const locUrls = [...sitemap.matchAll(/<loc>(https:\/\/hiacemedan\.com[^<]+)<\/loc>/g)].map((m) => m[1]);
const altUrls = [...sitemap.matchAll(/href="(https:\/\/hiacemedan\.com[^"]+)"/g)].map((m) => m[1]);
const urlList = Array.from(new Set([...locUrls, ...altUrls]));

console.log(`Submitting ${urlList.length} URLs to IndexNow for ${HOST}...`);

try {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: HOST,
      key: KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    }),
  });
  const text = await res.text();
  console.log(`IndexNow response: HTTP ${res.status}${text ? ` — ${text}` : ''}`);
} catch (err) {
  console.warn('IndexNow notification warning (non-fatal):', err.message);
}
