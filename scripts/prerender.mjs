import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const clientDir = path.join(rootDir, 'dist/client');
const staticDir = path.join(rootDir, 'dist/static');
const serverEntry = path.join(rootDir, 'dist/server/entry-server.js');

fs.rmSync(staticDir, { recursive: true, force: true });
fs.cpSync(clientDir, staticDir, { recursive: true });

const template = fs.readFileSync(path.join(clientDir, 'index.html'), 'utf-8');
const { render } = await import(serverEntry);

// Parse all routes from sitemap.xml so static export matches 1:1
const sitemap = fs.readFileSync(path.join(rootDir, 'public/sitemap.xml'), 'utf-8');
const locMatches = [...sitemap.matchAll(/<loc>https:\/\/haicemedan\.com([^<]+)<\/loc>/g)].map((m) => m[1]);

// Also include /id/fleet/<slug> routes
const fleetMatches = [...sitemap.matchAll(/href="https:\/\/haicemedan\.com(\/id\/fleet\/[^"]+)"/g)].map((m) => m[1]);
const allRoutes = Array.from(new Set([...locMatches, ...fleetMatches]));

for (const routePath of allRoutes) {
  const isId = routePath === '/id' || routePath.startsWith('/id/');
  const lang = isId ? 'id' : 'en';
  const blogMatch = routePath.match(/^\/(?:id\/)?blog\/([^/]+)\/?$/);
  const fleetMatch = routePath.match(/^\/(?:id\/)?fleet\/([^/]+)\/?$/);

  const {
    html: appHtml,
    title,
    description,
    canonical,
    ogImage,
    hreflangEn,
    hreflangId,
    jsonLd,
  } = render({
    lang,
    blogSlug: blogMatch ? blogMatch[1] : null,
    fleetSlug: fleetMatch ? fleetMatch[1] : null,
  });

  const ogLocale = lang === 'en' ? 'en_US' : 'id_ID';
  const rendered = template
    .replace('<html lang="en">', `<html lang="${lang}">`)
    .replaceAll('<!--app-title-->', title)
    .replaceAll('<!--app-desc-->', description)
    .replaceAll('<!--app-canonical-->', canonical)
    .replaceAll('<!--app-og-image-->', ogImage)
    .replaceAll('<!--app-hreflang-en-->', hreflangEn)
    .replaceAll('<!--app-hreflang-id-->', hreflangId)
    .replace('<!--app-og-locale-->', ogLocale)
    .replace('<!--app-jsonld-->', jsonLd || '')
    .replace('<!--app-html-->', appHtml);

  const outFile =
    routePath === '/'
      ? path.join(staticDir, 'index.html')
      : path.join(staticDir, routePath.replace(/^\/+/, ''), 'index.html');

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, rendered, 'utf-8');
}

// Apache cPanel .htaccess for clean URLs & SPA fallback
const htaccess = `RewriteEngine On
RewriteBase /
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
`;
fs.writeFileSync(path.join(staticDir, '.htaccess'), htaccess, 'utf-8');

console.log(`Pre-rendered ${allRoutes.length} static SEO pages into dist/static`);
