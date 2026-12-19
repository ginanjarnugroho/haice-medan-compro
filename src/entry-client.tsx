import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import type { ActivePage } from './components/SiteNavbar.tsx';
import type { Lang } from './data/i18n.ts';

const pathname = window.location.pathname;
const isId =
  pathname === '/id' ||
  pathname.startsWith('/id/') ||
  new URLSearchParams(window.location.search).get('lang') === 'id';
const initialLang: Lang = isId ? 'id' : 'en';

const blogMatch = pathname.match(/^\/(?:id\/)?blog\/([^/]+)\/?$/);
const initialBlogSlug = blogMatch ? blogMatch[1] : null;

const fleetMatch = pathname.match(/^\/(?:id\/)?fleet\/([^/]+)\/?$/);
const initialFleetSlug = fleetMatch ? fleetMatch[1] : null;
const pageMatch = pathname.match(
  /^\/(?:id\/)?(about|routes|blog|faq|contact|terms|privacy|medan-car-rental|kualanamu-airport-transfer|medan-to-lake-toba-hiace|medan-to-berastagi-hiace|charter-bus-medan)\/?$/,
);
const initialPage: ActivePage = pageMatch ? (pageMatch[1] as ActivePage) : 'home';
const initialAdmin = pathname === '/admin' || pathname === '/admin/';

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <App
      initialLang={initialLang}
      initialPage={initialPage}
      initialBlogSlug={initialBlogSlug}
      initialFleetSlug={initialFleetSlug}
      initialAdmin={initialAdmin}
    />
  </StrictMode>,
);
