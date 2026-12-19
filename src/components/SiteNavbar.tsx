import { useState } from 'react';
import { Globe, Menu, MessageCircle, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COPY, type Lang } from '../data/i18n';
import type { RouteSlug } from '../data/routeLandingPages';

export type ActivePage = 'home' | 'about' | 'routes' | 'blog' | 'faq' | 'contact' | 'terms' | 'privacy' | RouteSlug;

interface SiteNavbarProps {
  lang: Lang;
  activePage: ActivePage;
  solid?: boolean;
  onNavigate: (page: ActivePage) => void;
  onToggleLanguage: () => void;
  waNumber: string;
}

export default function SiteNavbar({
  lang,
  activePage,
  solid = true,
  onNavigate,
  onToggleLanguage,
  waNumber,
}: SiteNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = COPY[lang];
  const prefix = lang === 'id' ? '/id' : '';

  const navItems: { id: ActivePage; label: string; href: string }[] = [
    { id: 'home', label: t.nav.home, href: prefix || '/' },
    { id: 'routes', label: t.nav.routes, href: `${prefix}/routes` },
    { id: 'blog', label: t.nav.blog, href: `${prefix}/blog` },
    { id: 'faq', label: t.nav.faq, href: `${prefix}/faq` },
    { id: 'contact', label: t.nav.contact, href: `${prefix}/contact` },
  ];

  const altHref = activePage === 'home'
    ? (lang === 'en' ? '/id' : '/')
    : (lang === 'en' ? `/id/${activePage}` : `/${activePage}`);

  return (
    <header className={`hm-navbar ${solid || mobileMenuOpen ? 'is-solid' : ''}`}>
      <a
        href={lang === 'id' ? '/id' : '/'}
        onClick={(e) => {
          e.preventDefault();
          setMobileMenuOpen(false);
          onNavigate('home');
        }}
        className="inline-flex items-center gap-2.5 font-light text-[22px] sm:text-[25px] tracking-tight whitespace-nowrap cursor-pointer"
      >
        <BrandLogo size={30} />
        <span>Hiace Medan</span>
      </a>

      <nav className="hidden lg:flex items-center gap-9" aria-label="Primary">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.id);
            }}
            aria-current={activePage === item.id ? 'page' : undefined}
            className={`hm-nav-link ${activePage === item.id ? 'font-bold underline underline-offset-8' : ''}`}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3 sm:gap-4">
        <a
          href={altHref}
          onClick={(e) => {
            e.preventDefault();
            onToggleLanguage();
          }}
          aria-label="Switch language (ID / EN)"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-current/30 text-[11.5px] font-bold tracking-wider uppercase hover:bg-white/15 transition cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 stroke-[1.7]" />
          <span>{lang.toUpperCase()}</span>
        </a>

        <a
          href={`https://wa.me/${waNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1d1a1c] text-white text-[12.5px] font-semibold hover:bg-[#25a25a] transition"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>{lang === 'en' ? 'Book Now' : 'Pesan'}</span>
        </a>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-current/30 cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-[74px] left-0 right-0 bg-[#fffcf9] border-b border-black/10 shadow-xl px-6 py-5 flex flex-col gap-3 text-[#1d1a1c]">
          <a
            href={lang === 'id' ? '/id' : '/'}
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onNavigate('home');
            }}
            className="py-2 text-[15px] font-semibold border-b border-black/[0.06]"
          >
            {lang === 'en' ? 'Home' : 'Beranda'}
          </a>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                onNavigate(item.id);
              }}
              className="py-2 text-[15px] font-semibold border-b border-black/[0.06] last:border-b-0"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
