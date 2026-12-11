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
const locMatches = [...sitemap.matchAll(/<loc>https:\/\/hiacemedan\.com([^<]+)<\/loc>/g)].map((m) => m[1]);

// Also include /id/fleet/<slug> routes
const fleetMatches = [...sitemap.matchAll(/href="https:\/\/hiacemedan\.com(\/id\/fleet\/[^"]+)"/g)].map((m) => m[1]);
const allRoutes = Array.from(new Set([...locMatches, ...fleetMatches]));

for (const routePath of allRoutes) {
  const isId = routePath === '/id' || routePath.startsWith('/id/');
  const lang = isId ? 'id' : 'en';
  const blogMatch = routePath.match(/^\/(?:id\/)?blog\/([^/]+)\/?$/);
  const fleetMatch = routePath.match(/^\/(?:id\/)?fleet\/([^/]+)\/?$/);
  const pageMatch = routePath.match(
    /^\/(?:id\/)?(routes|blog|faq|contact|terms|privacy|medan-car-rental|kualanamu-airport-transfer|medan-to-lake-toba-hiace|medan-to-berastagi-hiace|charter-bus-medan)\/?$/,
  );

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
    page: pageMatch ? pageMatch[1] : 'home',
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

  const cleanRoute = routePath.replace(/^\/+|\/+$/g, '');
  const outFile =
    routePath === '/'
      ? path.join(staticDir, 'index.html')
      : path.join(staticDir, `${cleanRoute}.html`);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, rendered, 'utf-8');
}

// Pre-render /admin CMS page with noindex, nofollow (excluded from sitemap)
const adminRes = render({ lang: 'id', isAdmin: true });
const adminHtml = template
  .replace('<html lang="en">', '<html lang="id">')
  .replace('<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />', '<meta name="robots" content="noindex, nofollow" />')
  .replaceAll('<!--app-title-->', adminRes.title)
  .replaceAll('<!--app-desc-->', adminRes.description)
  .replaceAll('<!--app-canonical-->', adminRes.canonical)
  .replaceAll('<!--app-og-image-->', adminRes.ogImage)
  .replaceAll('<!--app-hreflang-en-->', adminRes.hreflangEn)
  .replaceAll('<!--app-hreflang-id-->', adminRes.hreflangId)
  .replace('<!--app-og-locale-->', 'id_ID')
  .replace('<!--app-jsonld-->', '')
  .replace('<!--app-html-->', adminRes.html);
fs.mkdirSync(path.join(staticDir, 'admin'), { recursive: true });
fs.writeFileSync(path.join(staticDir, 'admin/index.html'), adminHtml, 'utf-8');

// Real 404 page (so missing URLs never return soft-404 200)
const notFoundHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex" />
  <title>404 — Page Not Found | Hiace Medan</title>
</head>
<body style="font-family:system-ui,-apple-system,sans-serif;background:#faf9f6;color:#1d1a1c;margin:0;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px;text-align:center;">
  <main style="max-width:460px;">
    <p style="font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#8C431C;font-weight:700;">404 Error</p>
    <h1 style="font-size:32px;margin:8px 0 12px;">Page Not Found</h1>
    <p style="color:#5c5156;line-height:1.6;margin-bottom:24px;">The page you are looking for has moved or does not exist.</p>
    <a href="/" style="display:inline-block;padding:12px 24px;border-radius:999px;background:#1d1a1c;color:#fff;text-decoration:none;font-weight:600;font-size:14px;">Back to Hiace Medan</a>
  </main>
</body>
</html>
`;
fs.writeFileSync(path.join(staticDir, '404.html'), notFoundHtml, 'utf-8');

// Apache cPanel .htaccess: 301 force HTTPS + non-www & real 404 for missing pages
const htaccess = `RewriteEngine On
RewriteBase /

# Force HTTPS and non-www (301 permanent redirect)
RewriteCond %{HTTPS} !=on [OR]
RewriteCond %{HTTP_HOST} ^www\\.hiacemedan\\.com$ [NC]
RewriteRule ^ https://hiacemedan.com%{REQUEST_URI} [L,R=301]

ErrorDocument 404 /404.html
`;
fs.writeFileSync(path.join(staticDir, '.htaccess'), htaccess, 'utf-8');

console.log(`Pre-rendered ${allRoutes.length} static SEO pages into dist/static`);
