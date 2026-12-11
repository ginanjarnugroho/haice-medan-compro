import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 4173);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
};

function detectRoute(url) {
  const [pathname, query = ''] = url.split('?');
  const params = new URLSearchParams(query);
  const isId = pathname === '/id' || pathname.startsWith('/id/') || params.get('lang') === 'id';
  const lang = isId ? 'id' : 'en';
  const blogMatch = pathname.match(/^\/(?:id\/)?blog\/([^/]+)\/?$/);
  const blogSlug = blogMatch ? blogMatch[1] : null;
  const fleetMatch = pathname.match(/^\/(?:id\/)?fleet\/([^/]+)\/?$/);
  const fleetSlug = fleetMatch ? fleetMatch[1] : null;
  const pageMatch = pathname.match(
    /^\/(?:id\/)?(routes|blog|faq|contact|terms|privacy|medan-car-rental|kualanamu-airport-transfer|medan-to-lake-toba-hiace|medan-to-berastagi-hiace|charter-bus-medan)\/?$/,
  );
  const page = pageMatch ? pageMatch[1] : 'home';
  const isAdmin = pathname === '/admin' || pathname === '/admin/';
  const isKnownHome = pathname === '/' || pathname === '/id' || pathname === '/id/';
  const isUnknownRoute = !isKnownHome && !pageMatch && !blogSlug && !fleetSlug && !isAdmin;
  return { lang, page, blogSlug, fleetSlug, isAdmin, isUnknownRoute };
}

async function startServer() {
  let vite;
  let templateProd = '';
  let renderProd;

  if (!isProd) {
    const { createServer } = await import('vite');
    vite = await createServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
  } else {
    templateProd = fs.readFileSync(path.resolve(__dirname, 'dist/client/index.html'), 'utf-8');
    const mod = await import('./dist/server/entry-server.js');
    renderProd = mod.render;
  }

  const server = http.createServer(async (req, res) => {
    const url = req.url || '/';
    const cleanUrl = url.split('?')[0];

    const handleSSR = async () => {
      try {
        const { lang, page, blogSlug, fleetSlug, isAdmin, isUnknownRoute } = detectRoute(url);
        if (isUnknownRoute) {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>404 — Page Not Found | Haice Medan</title></head><body style="font-family:sans-serif;padding:48px;text-align:center;background:#faf9f6;color:#1d1a1c"><h1>404 — Page Not Found</h1><p>The page you requested could not be found.</p><p><a href="/" style="color:#8C431C">Return to Haice Medan Home</a></p></body></html>');
          return;
        }
        let template;
        let render;

        if (!isProd) {
          template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
          template = await vite.transformIndexHtml(url, template);
          const mod = await vite.ssrLoadModule('/src/entry-server.tsx');
          render = mod.render;
        } else {
          template = templateProd;
          render = renderProd;
        }

        const {
          html: appHtml,
          title,
          description,
          canonical,
          ogImage,
          hreflangEn,
          hreflangId,
          jsonLd,
          isBlogFound,
        } = render({ lang, page, blogSlug, fleetSlug, isAdmin });
        if (!isBlogFound) {
          res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>404 — Page Not Found | Haice Medan</title></head><body style="font-family:sans-serif;padding:48px;text-align:center;background:#faf9f6;color:#1d1a1c"><h1>404 — Page Not Found</h1><p>The page you requested could not be found.</p><p><a href="/" style="color:#8C431C">Return to Haice Medan Home</a></p></body></html>');
          return;
        }
        const ogLocale = lang === 'en' ? 'en_US' : 'id_ID';

        const html = template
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

        const finalHtml = isAdmin
          ? html.replace('<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />', '<meta name="robots" content="noindex, nofollow" />')
          : html;

        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(finalHtml);
      } catch (err) {
        if (!isProd && vite) vite.ssrFixStacktrace(err);
        console.error(err);
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Internal Server Error');
      }
    };

    if (!isProd) {
      vite.middlewares(req, res, handleSSR);
    } else {
      const staticPath = path.resolve(__dirname, 'dist/client', cleanUrl.replace(/^\/+/, ''));
      if (cleanUrl !== '/' && fs.existsSync(staticPath) && fs.statSync(staticPath).isFile()) {
        const ext = path.extname(staticPath);
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        fs.createReadStream(staticPath).pipe(res);
        return;
      }
      await handleSSR();
    }
  });

  server.listen(port, () => {
    console.log(`Haice Medan SSR server running at http://localhost:${port}`);
  });
}

startServer();
