import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, Users, Send, MessageCircle, X, ShieldCheck, Clock, Award, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Footer from './components/Footer';
import SiteNavbar, { type ActivePage } from './components/SiteNavbar';
import {
  RoutesPageContent,
  BlogHubPageContent,
  FaqPageContent,
  ContactPageContent,
  TermsPageContent,
  PrivacyPageContent,
} from './components/SubPages';
import CarDetailShowcase, { type BookingDetails } from './components/CarDetailShowcase';
import BlogDetailPage from './components/BlogDetailPage';
import { getFleet, type FleetItem } from './data/fleet';
import { getBlogs } from './data/blogs';
import { COPY, type Lang } from './data/i18n';

const AdminCmsPage = lazy(() => import('./components/AdminCmsPage'));

const WA_NUMBER = '6282277508804';

const SLIDE_IMAGES = [
  { src: '/assets/hero-hiace.webp', pos: 'center 62%' },
  { src: '/assets/hero-bus.webp', pos: 'center 55%' },
  { src: '/assets/hero-premium.webp', pos: 'center 45%' },
];

const THUMB_IMAGES = [
  { slideIdx: 2, img: '/assets/card-luxury-sedan.webp', label: 'Mobil Premium' },
  { slideIdx: 1, img: '/assets/card-bigbus.webp', label: 'Mini & Bus Gedek' },
  { slideIdx: 0, img: '/assets/card-hiace-lux.webp', label: 'Semua Tipe Hiace' },
];

const sameDay = (a: Date | null, b: Date | null) =>
  Boolean(a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate());

export default function App({
  initialLang = 'en',
  initialPage = 'home',
  initialBlogSlug = null,
  initialFleetSlug = null,
  initialAdmin = false,
}: {
  initialLang?: Lang;
  initialPage?: ActivePage;
  initialBlogSlug?: string | null;
  initialFleetSlug?: string | null;
  initialAdmin?: boolean;
}) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [activePage, setActivePage] = useState<ActivePage>(initialPage);
  const [adminMode, setAdminMode] = useState<boolean>(initialAdmin);
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | null>(initialBlogSlug);
  const [detailUnitSlug, setDetailUnitSlug] = useState<string | null>(initialFleetSlug);
  const t = COPY[lang];
  const FLEET = getFleet(lang);
  const BLOGS = getBlogs(lang);
  const activeBlog = activeBlogSlug ? BLOGS.find((b) => b.slug === activeBlogSlug) || null : null;
  const detailUnit = detailUnitSlug ? FLEET.find((u) => u.slug === detailUnitSlug) || null : null;

  const fmtShort = (d: Date) => `${d.getDate()} ${t.search.monthsShort[d.getMonth()]}`;
  const fmtFull = (d: Date) => `${d.getDate()} ${t.search.monthsShort[d.getMonth()]} ${d.getFullYear()}`;

  const getPageTitle = (page: ActivePage, l: Lang) => {
    if (page === 'routes') return l === 'en' ? 'Routes & Tour Rates | Haice Medan' : 'Rute & Tarif Paket Wisata | Haice Medan';
    if (page === 'blog') return l === 'en' ? 'Medan & Lake Toba Travel Blog | Haice Medan' : 'Blog Wisata Medan & Danau Toba | Haice Medan';
    if (page === 'faq') return l === 'en' ? 'Rental FAQ & Terms | Haice Medan' : 'FAQ & Ketentuan Sewa | Haice Medan';
    if (page === 'contact') return l === 'en' ? 'Contact & 24/7 WhatsApp Dispatch | Haice Medan' : 'Kontak & Booking WhatsApp 24 Jam | Haice Medan';
    if (page === 'terms') return l === 'en' ? 'Terms & Conditions | Haice Medan' : 'Syarat & Ketentuan Sewa | Haice Medan';
    if (page === 'privacy') return l === 'en' ? 'Privacy Policy | Haice Medan' : 'Kebijakan Privasi | Haice Medan';
    return COPY[l].metaTitle;
  };

  const navigateTo = (page: ActivePage) => {
    setActiveBlogSlug(null);
    setDetailUnitSlug(null);
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const prefix = lang === 'id' ? '/id' : '';
      const path = page === 'home' ? (lang === 'id' ? '/id' : '/') : `${prefix}/${page}`;
      window.history.pushState({ page, lang }, '', path);
      document.title = getPageTitle(page, lang);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const openBlog = (slug: string) => {
    setActiveBlogSlug(slug);
    const targetBlog = BLOGS.find((b) => b.slug === slug);
    if (typeof window !== 'undefined') {
      const path = lang === 'en' ? `/blog/${slug}` : `/id/blog/${slug}`;
      window.history.pushState({ blogSlug: slug, lang, page: activePage }, '', path);
      if (targetBlog) document.title = targetBlog.metaTitle;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const closeBlog = () => {
    setActiveBlogSlug(null);
    if (typeof window !== 'undefined') {
      const backPage = activePage === 'blog' ? 'blog' : 'home';
      const prefix = lang === 'id' ? '/id' : '';
      const path = backPage === 'home' ? (lang === 'id' ? '/id' : '/') : `${prefix}/${backPage}`;
      window.history.pushState({ blogSlug: null, lang, page: backPage }, '', path);
      document.title = getPageTitle(backPage, lang);
    }
  };

  const openFleetDetail = (u: FleetItem) => {
    setDetailUnitSlug(u.slug);
    if (typeof window !== 'undefined') {
      const path = lang === 'en' ? `/fleet/${u.slug}` : `/id/fleet/${u.slug}`;
      window.history.pushState({ fleetSlug: u.slug, lang, page: activePage }, '', path);
      document.title = `${u.name} (${u.seats}) — Haice Medan`;
    }
  };

  const closeFleetDetail = () => {
    setDetailUnitSlug(null);
    if (typeof window !== 'undefined') {
      const prefix = lang === 'id' ? '/id' : '';
      const path = activeBlog
        ? `${prefix}/blog/${activeBlog.slug}`
        : activePage === 'home'
          ? (lang === 'id' ? '/id' : '/')
          : `${prefix}/${activePage}`;
      window.history.pushState({ fleetSlug: null, blogSlug: activeBlog?.slug || null, lang, page: activePage }, '', path);
      document.title = activeBlog ? activeBlog.metaTitle : getPageTitle(activePage, lang);
    }
  };

  const switchLanguage = (next: Lang) => {
    const currentIdx = activeBlogSlug ? BLOGS.findIndex((b) => b.slug === activeBlogSlug) : -1;
    const nextBlogs = getBlogs(next);
    const nextSlug = currentIdx >= 0 && nextBlogs[currentIdx] ? nextBlogs[currentIdx].slug : null;
    setLang(next);
    setActiveBlogSlug(nextSlug);
    if (typeof window !== 'undefined') {
      document.documentElement.lang = next;
      const prefix = next === 'id' ? '/id' : '';
      if (detailUnitSlug) {
        window.history.pushState({}, '', `${prefix}/fleet/${detailUnitSlug}`);
      } else if (nextSlug && nextBlogs[currentIdx]) {
        document.title = nextBlogs[currentIdx].metaTitle;
        window.history.pushState({}, '', `${prefix}/blog/${nextSlug}`);
      } else {
        document.title = getPageTitle(activePage, next);
        window.history.pushState({}, '', activePage === 'home' ? (next === 'id' ? '/id' : '/') : `${prefix}/${activePage}`);
      }
    }
  };

  const toggleLanguage = () => switchLanguage(lang === 'id' ? 'en' : 'id');
  const [navSolid, setNavSolid] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [captionVisible, setCaptionVisible] = useState(false);
  const [vw, setVw] = useState(typeof window !== 'undefined' ? window.innerWidth : 1280);
  const [heroH, setHeroH] = useState(typeof window !== 'undefined' ? window.innerHeight : 800);

  // Search bar state
  const [activeField, setActiveField] = useState<'dest' | 'checkin' | 'checkout' | 'guests'>('checkin');
  const [openPop, setOpenPop] = useState<'dest' | 'calendar' | 'guests' | null>(null);
  const [pickupLocation, setPickupLocation] = useState<string>(initialLang === 'en' ? 'Medan City' : 'Kota Medan');
  const [searchError, setSearchError] = useState<string | null>(null);
  const [calYear, setCalYear] = useState(2026);
  const [calMonth, setCalMonth] = useState(11);
  const [checkinDate, setCheckinDate] = useState<Date | null>(null);
  const [checkoutDate, setCheckoutDate] = useState<Date | null>(null);
  const [adults, setAdults] = useState(8);
  const [children, setChildren] = useState(0);

  // Fleet, Compare & Detail state
  const [activeGroup, setActiveGroup] = useState<'all' | FleetItem['group']>('all');
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [blogFilter, setBlogFilter] = useState<'all' | 'guides' | 'stories'>('all');
  const [blogPage, setBlogPage] = useState(1);

  // Refs for smooth animation without re-renders
  const heroRef = useRef<HTMLElement>(null);
  const slideStackRef = useRef<HTMLDivElement>(null);
  const cloudBottomRef = useRef<HTMLDivElement>(null);
  const cloudTopRef = useRef<HTMLDivElement>(null);
  const heroRailRef = useRef<HTMLDivElement>(null);
  const mistRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const isWipingRef = useRef(false);
  const currentSlideRef = useRef(0);

  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname;
      const isId = p === '/id' || p.startsWith('/id/');
      const nextLang: Lang = isId ? 'id' : 'en';
      const blogMatch = p.match(/^\/(?:id\/)?blog\/([^/]+)\/?$/);
      const fleetMatch = p.match(/^\/(?:id\/)?fleet\/([^/]+)\/?$/);
      const pageMatch = p.match(/^\/(?:id\/)?(routes|blog|faq|contact|terms|privacy)\/?$/);
      const nextPage: ActivePage = pageMatch ? (pageMatch[1] as ActivePage) : 'home';
      setLang(nextLang);
      setActivePage(nextPage);
      setActiveBlogSlug(blogMatch ? blogMatch[1] : null);
      setDetailUnitSlug(fleetMatch ? fleetMatch[1] : null);
      document.documentElement.lang = nextLang;
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setHeroReady(true), 40);
    const t2 = setTimeout(() => setCaptionVisible(true), 350);
    const onResize = () => {
      setVw(window.innerWidth);
      if (heroRef.current) setHeroH(heroRef.current.offsetHeight);
    };
    onResize();
    window.addEventListener('resize', onResize);

    const onScroll = () => {
      const sy = window.scrollY;
      const vh = window.innerHeight || 1;
      setNavSolid(Boolean(detailUnit) || sy > vh * 0.3);
      if (slideStackRef.current) slideStackRef.current.style.transform = `translate3d(0, ${sy * 0.42}px, 0)`;
      if (cloudBottomRef.current) cloudBottomRef.current.style.transform = `translate3d(0, ${-sy * 0.38}px, 0) scale(${1 + (0.35 * sy) / vh})`;
      if (cloudTopRef.current) {
        cloudTopRef.current.style.opacity = String(Math.min(1, Math.max(0, sy / (0.45 * vh))));
        cloudTopRef.current.style.transform = `translate3d(0, ${-sy * 0.18}px, 0)`;
      }
      if (heroRailRef.current) {
        heroRailRef.current.style.opacity = String(Math.max(0, 1 - sy / (0.5 * vh)));
        heroRailRef.current.style.transform = `translate3d(0, ${sy * 0.2}px, 0)`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, [detailUnit]);

  const goToSlide = (nextIdx: number) => {
    if (isWipingRef.current || nextIdx === currentSlideRef.current) return;
    const prevIdx = currentSlideRef.current;
    isWipingRef.current = true;
    setCaptionVisible(false);
    currentSlideRef.current = nextIdx;
    setCurrentSlide(nextIdx);
    setTimeout(() => setCaptionVisible(true), 650);

    const outgoing = slideRefs.current[prevIdx];
    const incoming = slideRefs.current[nextIdx];
    if (!outgoing || !incoming) {
      isWipingRef.current = false;
      return;
    }

    incoming.style.zIndex = '3';
    incoming.style.opacity = '1';
    const start = performance.now();
    const duration = 1250;
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      const p = ease(raw);
      const mask = `linear-gradient(to left, #000 ${p * 135 - 35}%, rgba(0,0,0,.6) ${p * 135 - 17.5}%, transparent ${p * 135}%)`;
      incoming.style.webkitMaskImage = mask;
      incoming.style.maskImage = mask;

      if (mistRef.current) {
        mistRef.current.style.transform = `translate3d(${window.innerWidth * (1 - (p * 1.15 - 0.08)) - window.innerWidth * 0.17}px, 0, 0)`;
        mistRef.current.style.opacity = String(Math.sin(Math.PI * raw) * 0.95);
      }

      if (raw < 1) {
        requestAnimationFrame(tick);
      } else {
        outgoing.style.zIndex = '1';
        outgoing.style.opacity = '0';
        incoming.style.zIndex = '2';
        incoming.style.webkitMaskImage = '';
        incoming.style.maskImage = '';
        if (mistRef.current) mistRef.current.style.opacity = '0';
        isWipingRef.current = false;
      }
    };
    requestAnimationFrame(tick);
  };

  useEffect(() => {
    document.body.style.overflow = detailUnit ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeFleetDetail();
        setCompareModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [detailUnit]);

  useEffect(() => {
    const id = setInterval(() => {
      if (!detailUnit) goToSlide((currentSlideRef.current + 1) % 3);
    }, 5200);
    return () => clearInterval(id);
  }, [detailUnit]);

  // Right rail geometry (responsive for mobile so thumbnails don't crowd the title)
  const isMobile = vw < 640;
  const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
  const activeSize = isMobile ? 68 : clamp(vw * 0.113, 96, 190);
  const inactiveSize = isMobile ? 38 : clamp(vw * 0.054, 46, 92);
  const thumbGap = isMobile ? 8 : Math.max(8, vw * 0.009);
  const centerX = isMobile ? vw - 48 : vw * 0.855;
  const activeThumbIdx = [2, 1, 0][currentSlide];

  let railY = isMobile ? 74 + heroH * 0.2 : 74 + heroH * 0.085;
  let activeCenterY = railY;
  let activeLeft = centerX - activeSize / 2;

  const thumbPositions = THUMB_IMAGES.map((t, i) => {
    const isAct = i === activeThumbIdx;
    const size = isAct ? activeSize : inactiveSize;
    const left = centerX - size / 2;
    const top = railY;
    if (isAct) {
      activeCenterY = top + size / 2;
      activeLeft = left;
    }
    railY += size + thumbGap;
    return { ...t, isAct, size, left, top };
  });

  const rInner = activeSize / 2 + vw * 0.05;
  const rOuter = activeSize / 2 + vw * 0.108;
  const connLen = Math.max(40, vw * 0.047);
  const connLeft = activeLeft - vw * 0.008 - connLen;
  const capWidth = Math.min(340, connLeft - 24);

  const bookViaWa = (u: FleetItem, details?: BookingDetails) => {
    const isEn = lang === 'en';
    if (details) {
      const pkgLabel = details.pkg === 'allin' ? (isEn ? 'All-In (Fuel & Tolls)' : 'All-In (BBM & Tol)') : (isEn ? 'Unit + Driver' : 'Unit + Sopir');
      const notesLine = details.notes ? `\n• ${isEn ? 'Notes' : 'Catatan'}: ${details.notes}` : '';
      const msg = isEn
        ? `Hello Haice Medan, I would like to book:\n• Unit: *${u.name}*\n• Route: *${details.route}*\n• Package: *${pkgLabel}*\n• Pickup Date: *${details.date}*\n• Duration: *${details.days} days*\n• Passengers: *${details.pax} pax*\n• Est. Total: *${details.totalStr}*${notesLine}\nPlease confirm availability.`
        : `Halo Haice Medan, saya ingin booking:\n• Unit: *${u.name}*\n• Rute: *${details.route}*\n• Paket: *${pkgLabel}*\n• Tanggal Jemput: *${details.date}*\n• Durasi: *${details.days} hari*\n• Penumpang: *${details.pax} orang*\n• Estimasi Total: *${details.totalStr}*${notesLine}\nMohon info ketersediaannya.`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      return;
    }
    const s = checkinDate ? fmtFull(checkinDate) : (isEn ? 'Dec 22, 2026' : '22 Des 2026');
    const e = checkoutDate ? fmtFull(checkoutDate) : (isEn ? 'Dec 27, 2026' : '27 Des 2026');
    const msg = isEn
      ? `Hello Haice Medan, I would like to book *${u.name}* (${u.price}/day) for *${s}* to *${e}*, *${adults + children} passengers*. Please confirm availability.`
      : `Halo Haice Medan, saya ingin booking *${u.name}* (${u.price}/hari) untuk tanggal *${s}* s/d *${e}*, jumlah penumpang *${adults + children} orang*.\nMohon info ketersediaannya.`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  const toggleCompare = (id: number) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      const next = prev.length >= 2 ? prev.slice(1) : [...prev];
      return [...next, id];
    });
  };

  const filteredFleet = activeGroup === 'all' ? FLEET : FLEET.filter((u) => u.group === activeGroup);

  // Calendar grid
  const firstDay = new Date(calYear, calMonth, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  const computedDays =
    checkinDate && checkoutDate
      ? Math.max(1, Math.min(14, Math.round((checkoutDate.getTime() - checkinDate.getTime()) / 86400000)))
      : 2;
  const computedDateIso = checkinDate
    ? `${checkinDate.getFullYear()}-${String(checkinDate.getMonth() + 1).padStart(2, '0')}-${String(checkinDate.getDate()).padStart(2, '0')}`
    : '2026-12-22';

  if (adminMode) {
    return (
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#faf9f6] text-sm text-[#5c5156]">Loading Studio CMS...</div>}>
        <AdminCmsPage
          onBackHome={() => {
            setAdminMode(false);
            if (typeof window !== 'undefined') {
              window.history.pushState({}, '', '/');
              document.title = COPY[lang].metaTitle;
            }
          }}
        />
      </Suspense>
    );
  }

  if (activeBlog) {
    return (
      <>
        <BlogDetailPage
          post={activeBlog}
          allPosts={BLOGS}
          lang={lang}
          onBackHome={closeBlog}
          onSelectPost={openBlog}
          onOpenUnit={(unitId) => {
            const target = FLEET.find((u) => u.id === unitId) || FLEET[0];
            openFleetDetail(target);
          }}
          onToggleLanguage={switchLanguage}
        />
        {detailUnit && (
          <CarDetailShowcase
            lang={lang}
            unit={detailUnit}
            checkinText={checkinDate ? fmtFull(checkinDate) : (lang === 'en' ? 'Dec 22, 2026' : '22 Des 2026')}
            checkoutText={checkoutDate ? fmtFull(checkoutDate) : (lang === 'en' ? 'Dec 27, 2026' : '27 Des 2026')}
            initialDays={computedDays}
            initialDateIso={computedDateIso}
            paxCount={adults + children}
            onClose={closeFleetDetail}
            onBookWa={(u, details) => bookViaWa(u, details)}
          />
        )}
      </>
    );
  }

  if (detailUnit) {
    return (
      <CarDetailShowcase
        lang={lang}
        unit={detailUnit}
        checkinText={checkinDate ? fmtFull(checkinDate) : (lang === 'en' ? 'Dec 22, 2026' : '22 Des 2026')}
        checkoutText={checkoutDate ? fmtFull(checkoutDate) : (lang === 'en' ? 'Dec 27, 2026' : '27 Des 2026')}
        initialDays={computedDays}
        initialDateIso={computedDateIso}
        paxCount={adults + children}
        onClose={closeFleetDetail}
        onBookWa={(u, details) => bookViaWa(u, details)}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteNavbar
        lang={lang}
        activePage={activePage}
        solid={activePage !== 'home' || navSolid || Boolean(detailUnit)}
        onNavigate={navigateTo}
        onToggleLanguage={toggleLanguage}
        waNumber={WA_NUMBER}
      />

      <main className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
        {activePage === 'home' && (
          <>
        {/* Cinematic 3-Slide Hero */}
        <section ref={heroRef} id="hero" className={`hm-hero ${heroReady ? 'is-ready' : ''}`}>
          <div ref={slideStackRef} className="absolute inset-0 will-change-transform">
            {SLIDE_IMAGES.map((s, idx) => (
              <article
                key={s.src}
                ref={(el) => { slideRefs.current[idx] = el; }}
                className={`absolute inset-0 overflow-hidden pointer-events-none ${idx === 2 ? 'hm-slide-3' : ''}`}
                style={{ zIndex: idx === 0 ? 2 : 1, opacity: idx === 0 ? 1 : 0 }}
              >
                <div className="absolute -inset-[3%] w-[106%] h-[106%] scale-[1.04]">
                  <img
                    src={s.src}
                    alt={t.heroSlides[idx].alt}
                    width={1920}
                    height={1080}
                    className="w-full h-full object-cover block select-none"
                    style={{ objectPosition: s.pos }}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={idx === 0 ? 'high' : 'low'}
                  />
                </div>
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(180deg, rgba(84,64,74,.42) 0%, rgba(84,64,74,.08) 26%, transparent 46%)' }}
                />
                {idx === 0 && (
                  <h1 className="hm-slide-title">
                    {t.heroSlides[0].words.map((w, wi) => (
                      <span key={w} className="hm-word-mask mr-[0.22em]">
                        <span className="hm-word" style={{ transitionDelay: `${wi * 90}ms` }}>{w}</span>
                      </span>
                    ))}
                  </h1>
                )}
                {idx === 1 && (
                  <h2 className="hm-slide-title">
                    {t.heroSlides[1].words.map((w, wi) => (
                      <span key={w} className="hm-word-mask mr-[0.22em]">
                        <span className="hm-word" style={{ transitionDelay: `${wi * 70}ms` }}>{w}</span>
                      </span>
                    ))}
                  </h2>
                )}
                {idx === 2 && (
                  <h2 className="hm-slide-title">
                    <span className="hm-word-mask"><span className="hm-word">{t.heroSlides[2].words[0]}</span></span><br />
                    <span className="hm-word-mask"><span className="hm-word">{t.heroSlides[2].words[1]}</span></span>
                  </h2>
                )}
              </article>
            ))}
          </div>

          <div
            ref={mistRef}
            className="absolute -top-[10%] -bottom-[10%] w-[34vw] z-[5] pointer-events-none opacity-0 blur-[10px]"
            style={{ background: 'radial-gradient(ellipse at center, rgba(255,236,226,.75) 0%, rgba(255,236,226,.32) 45%, transparent 72%)' }}
          />

          {/* Volumetric Clouds */}
          <div ref={cloudBottomRef} className="absolute -left-[4%] -right-[4%] -bottom-[6%] h-[78%] z-[7] pointer-events-none mix-blend-screen">
            <div
              className="hm-cloud-back absolute inset-0 bg-cover bg-bottom"
              style={{
                backgroundImage: "url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_6590354a-216c-40a2-9f84-93abe97dc7b1.png&w=1200&q=75')",
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
                maskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
              }}
            />
            <div
              className="hm-cloud-front absolute inset-0 bg-cover bg-bottom"
              style={{
                backgroundImage: "url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_6590354a-216c-40a2-9f84-93abe97dc7b1.png&w=1200&q=75')",
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
                maskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
              }}
            />
          </div>

          <div ref={cloudTopRef} className="absolute -left-[4%] -right-[4%] -top-[30%] h-[80%] z-[8] pointer-events-none mix-blend-screen opacity-0">
            <div
              className="absolute inset-0 bg-cover bg-bottom -scale-y-100"
              style={{
                backgroundImage: "url('https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_6590354a-216c-40a2-9f84-93abe97dc7b1.png&w=1200&q=75')",
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
                maskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
              }}
            />
          </div>

          <div
            className="absolute inset-x-0 bottom-0 h-[46%] z-[9] pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, rgba(247,217,198,0) 0%, rgba(247,217,198,.45) 45%, rgba(247,217,198,.92) 82%, #f7d9c6 100%)' }}
          />

          {/* Right Rail */}
          <div ref={heroRailRef} className="absolute inset-0 z-[12] pointer-events-none">
            <div
              className="absolute rounded-full border-[1.6px] border-white/50 transition-all duration-900"
              style={{ width: rInner * 2, height: rInner * 2, left: centerX - rInner, top: activeCenterY - rInner, opacity: heroReady ? 1 : 0 }}
            />
            <div
              className="absolute rounded-full border-[1.6px] border-white/50 transition-all duration-900"
              style={{ width: rOuter * 2, height: rOuter * 2, left: centerX - rOuter, top: activeCenterY - rOuter, opacity: heroReady ? 1 : 0 }}
            />

            {thumbPositions.map((t) => (
              <button
                key={t.label}
                type="button"
                aria-label={t.label}
                onClick={() => goToSlide(t.slideIdx)}
                className={`absolute rounded-full border-[3px] border-white/90 bg-cover bg-center pointer-events-auto cursor-pointer transition-all duration-700 hover:scale-105 ${t.isAct ? 'ring-2 ring-white/55 ring-offset-8 ring-offset-transparent' : ''}`}
                style={{
                  top: t.top,
                  left: t.left,
                  width: t.size,
                  height: t.size,
                  backgroundImage: `url('${t.img}')`,
                  boxShadow: '0 10px 26px rgba(60,30,30,.28)',
                  transform: heroReady ? 'scale(1)' : 'scale(0)',
                }}
              />
            ))}

            <div
              className="hidden sm:block absolute h-[3px] rounded-full bg-white origin-right transition-all duration-700"
              style={{ width: connLen, left: connLeft, top: activeCenterY - 1.5, transform: captionVisible ? 'scaleX(1)' : 'scaleX(0)' }}
            />

            <div
              className="hidden sm:flex items-start gap-4 text-right flex-row-reverse absolute -translate-y-1/2 transition-all duration-700"
              style={{ top: activeCenterY, left: Math.max(16, connLeft - 18 - capWidth), width: Math.max(180, capWidth) }}
            >
              <div
                className="w-[3px] bg-white rounded-full shrink-0 origin-top transition-transform duration-500"
                style={{ height: Math.max(84, vw * 0.065), transform: captionVisible ? 'scaleY(1)' : 'scaleY(0)' }}
              />
              <div
                className="text-white transition-all duration-700"
                style={{ clipPath: captionVisible ? 'inset(0 0 0 0)' : 'inset(0 100% 0 0)' }}
              >
                <h3 className="font-light text-[clamp(26px,2.75vw,40px)] leading-[1.08] drop-shadow mb-2 whitespace-nowrap">
                  {t.captions[currentSlide].title}
                </h3>
                <p className="text-[clamp(12px,1vw,14.5px)] opacity-90 max-w-[260px] ml-auto leading-snug">
                  {t.captions[currentSlide].desc}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Search Bar (straddles hero & fleet cleanly, outside hero overflow:hidden) */}
        <div
          className="relative z-[40] -mt-[11vh] sm:-mt-[15vh] mx-auto w-[min(900px,calc(100%-32px))] transition-all duration-1000"
          style={{ transform: heroReady ? 'translateY(0)' : 'translateY(30px)', opacity: heroReady ? 1 : 0 }}
        >
            {searchError && (
              <div className="mb-2.5 flex justify-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#1d1a1c] text-white px-4 py-1.5 text-[12px] font-medium shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f39419]" />
                  {searchError}
                </span>
              </div>
            )}

            <div className="relative w-full sm:h-[90px] rounded-[22px] sm:rounded-[26px] bg-white/95 backdrop-blur-md shadow-[0_18px_60px_rgba(120,70,60,.16)] grid grid-cols-2 sm:flex items-center p-2.5 sm:p-2.5 sm:pr-[18px] gap-1.5">
              <button
                type="button"
                onClick={() => { setActiveField('dest'); setOpenPop(openPop === 'dest' ? null : 'dest'); }}
                className={`sm:flex-[1.35] h-[62px] sm:h-[72px] rounded-[14px] flex items-start gap-2.5 p-3 sm:px-4 text-left transition cursor-pointer ${activeField === 'dest' ? 'bg-white shadow-[0_8px_24px_rgba(120,80,70,.14)]' : 'hover:bg-white'}`}
              >
                <MapPin className="w-4 h-4 mt-1 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[16px] sm:text-[20px] font-medium leading-tight truncate">{pickupLocation}</div>
                  <div className="text-[12px] sm:text-[13px] text-[#8a7f83] truncate">{t.search.citySub}</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => { setActiveField('checkin'); setOpenPop(openPop === 'calendar' ? null : 'calendar'); }}
                className={`sm:flex-1 h-[62px] sm:h-[72px] rounded-[14px] flex items-start gap-2.5 p-3 sm:px-4 text-left transition cursor-pointer ${
                  searchError && !checkinDate ? 'ring-2 ring-[#f39419] bg-white' : activeField === 'checkin' ? 'bg-white shadow-[0_8px_24px_rgba(120,80,70,.14)]' : 'hover:bg-white'
                }`}
              >
                <Calendar className="w-4 h-4 mt-1 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[16px] sm:text-[20px] font-medium leading-tight">{t.search.start}</div>
                  <div className={`text-[12px] sm:text-[13px] truncate ${checkinDate ? 'text-[#1d1a1c] font-medium' : 'text-[#8a7f83]'}`}>
                    {checkinDate ? fmtShort(checkinDate) : t.search.addDate}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => { setActiveField('checkout'); setOpenPop(openPop === 'calendar' ? null : 'calendar'); }}
                className={`sm:flex-1 h-[62px] sm:h-[72px] rounded-[14px] flex items-start gap-2.5 p-3 sm:px-4 text-left transition cursor-pointer ${
                  searchError && !checkoutDate ? 'ring-2 ring-[#f39419] bg-white' : activeField === 'checkout' ? 'bg-white shadow-[0_8px_24px_rgba(120,80,70,.14)]' : 'hover:bg-white'
                }`}
              >
                <Calendar className="w-4 h-4 mt-1 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[16px] sm:text-[20px] font-medium leading-tight">{t.search.end}</div>
                  <div className={`text-[12px] sm:text-[13px] truncate ${checkoutDate ? 'text-[#1d1a1c] font-medium' : 'text-[#8a7f83]'}`}>
                    {checkoutDate ? fmtShort(checkoutDate) : t.search.addDate}
                  </div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => { setActiveField('guests'); setOpenPop(openPop === 'guests' ? null : 'guests'); }}
                className={`sm:flex-1 h-[62px] sm:h-[72px] rounded-[14px] flex items-start gap-2.5 p-3 sm:px-4 text-left transition cursor-pointer ${activeField === 'guests' ? 'bg-white shadow-[0_8px_24px_rgba(120,80,70,.14)]' : 'hover:bg-white'}`}
              >
                <Users className="w-4 h-4 mt-1 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[16px] sm:text-[20px] font-medium leading-tight">{t.search.pax}</div>
                  <div className="text-[12px] sm:text-[13px] text-[#1d1a1c] font-medium truncate">{adults + children} {t.search.paxUnit}</div>
                </div>
              </button>

              <button
                type="button"
                aria-label="Cari armada"
                onClick={() => {
                  if (!checkinDate || !checkoutDate) {
                    setSearchError(
                      lang === 'en'
                        ? 'Please select pickup & return dates first'
                        : 'Pilih tanggal mulai & selesai sewa terlebih dahulu',
                    );
                    setOpenPop('calendar');
                    return;
                  }
                  setSearchError(null);
                  setOpenPop(null);
                  document.getElementById('armada')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="col-span-2 sm:col-span-1 w-full sm:w-10 h-11 sm:h-10 rounded-[11px] bg-[#141213] hover:bg-[#f39419] text-white inline-flex items-center justify-center shrink-0 sm:ml-2 transition cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>

              {/* Location Popover */}
              {openPop === 'dest' && (
                <div className="absolute top-[calc(100%+12px)] left-0 sm:left-2 w-[260px] bg-white rounded-[18px] shadow-[0_24px_60px_rgba(90,50,40,.22)] p-2.5 z-[80] border border-black/5">
                  {(lang === 'en'
                    ? ['Medan City', 'Kualanamu Airport (KNO)', 'Berastagi', 'Lake Toba / Parapat']
                    : ['Kota Medan', 'Bandara Kualanamu (KNO)', 'Berastagi', 'Danau Toba / Parapat']
                  ).map((loc) => (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        setPickupLocation(loc);
                        setOpenPop(null);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition cursor-pointer ${
                        pickupLocation === loc ? 'bg-[#1d1a1c] text-white' : 'text-[#1d1a1c] hover:bg-[#f7d9c6]/50'
                      }`}
                    >
                      {loc}
                    </button>
                  ))}
                </div>
              )}

              {/* Calendar Popover */}
              {openPop === 'calendar' && (
                <div className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 w-[286px] bg-white rounded-[18px] shadow-[0_24px_60px_rgba(90,50,40,.22)] p-5 z-[80] border border-black/5">
                  <div className="flex items-center justify-between mb-3.5">
                    <button
                      type="button"
                      onClick={() => {
                        if (calMonth === 0) { setCalMonth(11); setCalYear((y) => y - 1); }
                        else setCalMonth((m) => m - 1);
                      }}
                      className="w-7 h-7 rounded-full hover:bg-[#f5ebe5]"
                    >
                      &lsaquo;
                    </button>
                    <div className="text-[15px] font-semibold">{t.search.months[calMonth]} {calYear}</div>
                    <button
                      type="button"
                      onClick={() => {
                        if (calMonth === 11) { setCalMonth(0); setCalYear((y) => y + 1); }
                        else setCalMonth((m) => m + 1);
                      }}
                      className="w-7 h-7 rounded-full hover:bg-[#f5ebe5]"
                    >
                      &rsaquo;
                    </button>
                  </div>
                  <div className="grid grid-cols-7 justify-center text-center text-[11px] font-semibold text-[#8a7f83] pb-1.5">
                    {t.search.weekdays.map((d) => <span key={d}>{d}</span>)}
                  </div>
                  <div className="grid grid-cols-7 gap-y-1 justify-center">
                    {Array.from({ length: startOffset }).map((_, i) => <span key={`e-${i}`} />)}
                    {Array.from({ length: daysInMonth }).map((_, idx) => {
                      const d = idx + 1;
                      const dateObj = new Date(calYear, calMonth, d);
                      const isStart = sameDay(dateObj, checkinDate);
                      const isEnd = sameDay(dateObj, checkoutDate);
                      const inRange = Boolean(checkinDate && checkoutDate && dateObj > checkinDate && dateObj < checkoutDate);
                      const disabled = Boolean(checkinDate && !checkoutDate && dateObj < checkinDate);
                      return (
                        <button
                          key={d}
                          type="button"
                          disabled={disabled}
                          onClick={() => {
                            if (!checkinDate || (checkinDate && checkoutDate)) {
                              setCheckinDate(dateObj);
                              setCheckoutDate(null);
                              setSearchError(null);
                              setActiveField('checkout');
                            } else if (dateObj >= checkinDate) {
                              setCheckoutDate(dateObj);
                              setSearchError(null);
                              setTimeout(() => setOpenPop('guests'), 160);
                            }
                          }}
                          className={`w-[34px] h-[34px] text-[13px] font-medium rounded-[9px] flex items-center justify-center ${
                            isStart || isEnd
                              ? 'bg-[#141213] text-white font-semibold'
                              : inRange
                                ? 'bg-[#fbe7da] rounded-none'
                                : disabled
                                  ? 'text-[#ccc4c7]'
                                  : 'hover:bg-[#fbe7da]'
                          }`}
                        >
                          {d}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Guests Popover */}
              {openPop === 'guests' && (
                <div className="absolute top-[calc(100%+12px)] left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-12 w-[min(280px,90vw)] bg-white rounded-[18px] shadow-[0_24px_60px_rgba(90,50,40,.22)] p-5 z-[80] border border-black/5">
                  <div className="flex items-center justify-between py-2.5">
                    <div>
                      <div className="text-[14.5px] font-semibold">{t.search.adults}</div>
                      <div className="text-[12px] text-[#8a7f83]">{t.search.adultsSub}</div>
                    </div>
                    <div className="inline-flex items-center gap-3">
                      <button type="button" onClick={() => setAdults((a) => Math.max(1, a - 1))} className="w-7 h-7 rounded-full border border-black/20 hover:bg-[#1d1a1c] hover:text-white">&minus;</button>
                      <span className="text-[14.5px] font-semibold min-w-4 text-center">{adults}</span>
                      <button type="button" onClick={() => setAdults((a) => a + 1)} className="w-7 h-7 rounded-full border border-black/20 hover:bg-[#1d1a1c] hover:text-white">+</button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-2.5 border-t border-black/10">
                    <div>
                      <div className="text-[14.5px] font-semibold">{t.search.children}</div>
                      <div className="text-[12px] text-[#8a7f83]">{t.search.childrenSub}</div>
                    </div>
                    <div className="inline-flex items-center gap-3">
                      <button type="button" onClick={() => setChildren((c) => Math.max(0, c - 1))} className="w-7 h-7 rounded-full border border-black/20 hover:bg-[#1d1a1c] hover:text-white">&minus;</button>
                      <span className="text-[14.5px] font-semibold min-w-4 text-center">{children}</span>
                      <button type="button" onClick={() => setChildren((c) => c + 1)} className="w-7 h-7 rounded-full border border-black/20 hover:bg-[#1d1a1c] hover:text-white">+</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
        </div>

        {/* Complete Fleet Grid on Home */}
        <section id="armada" className="relative z-[15] pt-10 sm:pt-14 px-[var(--side-pad)] pb-12 sm:pb-16">
          <div className="flex items-center justify-between gap-4 flex-wrap mb-4">
            <div>
              <h2 className="font-serif-display text-[clamp(26px,2.45vw,36px)] text-[#1d1a1c]">
                {t.fleetSection.heading}
              </h2>
              <p className="text-[14px] text-[#5c5156] mt-1">
                {lang === 'en'
                  ? 'Select a unit to inspect cabin interior, customize your route, and book via WhatsApp.'
                  : 'Pilih unit untuk melihat interior kabin, atur rute perjalanan, dan pesan langsung via WhatsApp.'}
              </p>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
            {(['all', 'Hiace', 'Mini Bus', 'Bus Gedek', 'Mobil Premium'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setActiveGroup(g)}
                className={`shrink-0 px-4 py-2 rounded-full text-[13px] font-semibold border transition cursor-pointer ${
                  activeGroup === g
                    ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]'
                    : 'bg-white/65 text-[#5c5156] border-black/10 hover:bg-white'
                }`}
              >
                {g === 'all'
                  ? t.fleetSection.all
                  : g === 'Hiace'
                    ? t.fleetSection.hiace
                    : g === 'Bus Gedek' && lang === 'en'
                      ? 'Big Bus SHD'
                      : g === 'Mobil Premium' && lang === 'en'
                        ? 'Luxury Cars'
                        : g}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredFleet.map((u) => {
              const isPicked = compareIds.includes(u.id);
              const fleetHref = lang === 'en' ? `/fleet/${u.slug}` : `/id/fleet/${u.slug}`;
              return (
                <article
                  key={u.id}
                  className="bg-[#fffcf9] rounded-[18px] overflow-hidden border border-[#1d1a1c]/[0.08] shadow-[0_8px_24px_rgba(110,60,50,.06)] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(110,60,50,.12)] transition-all duration-400 group flex flex-col"
                >
                  <a
                    href={fleetHref}
                    onClick={(e) => {
                      e.preventDefault();
                      openFleetDetail(u);
                    }}
                    className="block flex-1"
                  >
                    <div className="aspect-[16/11] overflow-hidden bg-[#f4ece7]">
                      <img
                        src={u.img}
                        alt={u.name}
                        width={800}
                        height={550}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 sm:p-5 pb-0 sm:pb-0">
                      <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#8a7f83]">
                        {u.category} &middot; {u.seats}
                      </div>
                      <h3 className="font-serif-display text-[20px] sm:text-[21px] text-[#1d1a1c] leading-snug mt-1 group-hover:underline">
                        {u.name}
                      </h3>
                      <p className="text-[12.5px] text-[#5c5156] mt-1 line-clamp-1">
                        {u.cabin}
                      </p>
                    </div>
                  </a>
                  <div className="p-4 sm:p-5 pt-3.5 sm:pt-3.5 mt-4 border-t border-black/[0.07] flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[15px] font-semibold text-[#1d1a1c]">{u.price}</span>
                      <span className="text-[11px] text-[#8a7f83]">{t.fleetSection.perDay}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleCompare(u.id)}
                        className={`text-[11.5px] font-semibold transition cursor-pointer ${
                          isPicked ? 'text-[#f39419]' : 'text-[#8a7f83] hover:text-[#1d1a1c]'
                        }`}
                      >
                        {isPicked ? t.fleetSection.picked : t.fleetSection.compare}
                      </button>
                      <a
                        href={fleetHref}
                        onClick={(e) => {
                          e.preventDefault();
                          openFleetDetail(u);
                        }}
                        aria-label={`View ${u.name}`}
                        className="text-[12px] font-semibold text-[#1d1a1c] group-hover:translate-x-0.5 transition-transform"
                      >
                        &rarr;
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Exclusive Promo & Discount Cards */}
        <section id="promo" className="px-[var(--side-pad)] py-8 sm:py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C431C]">
                {lang === 'en' ? 'Exclusive Travel Deals' : 'Promo & Paket Hemat'}
              </div>
              <h2 className="font-serif-display text-[clamp(26px,2.45vw,36px)] text-[#1d1a1c] mt-1">
                {lang === 'en' ? 'Special Charter Discounts' : 'Penawaran Spesial Bulan Ini'}
              </h2>
            </div>
            <p className="text-[13px] text-[#5c5156] max-w-md">
              {lang === 'en'
                ? 'Tap any offer below to claim the promo rate directly with our 24/7 Medan WhatsApp dispatch.'
                : 'Klik salah satu promo di bawah untuk langsung klaim harga spesial lewat admin WhatsApp 24 jam.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                badge: lang === 'en' ? 'SAVE 10% · CODE: TOBA10' : 'HEMAT 10% · KODE: TOBA10',
                title: lang === 'en' ? 'Lake Toba & Samosir 3D2N Bundle' : 'Paket Wisata Danau Toba 3H2M',
                desc:
                  lang === 'en'
                    ? 'Book Hiace Premio Luxury or Commuter for 3+ days and enjoy 10% off daily charter + free Kualanamu (KNO) pickup.'
                    : 'Sewa Hiace Premio Luxury atau Commuter minimal 3 hari, langsung diskon 10% + gratis jemput Bandara Kualanamu.',
                oldPrice: 'Rp 5.550.000',
                newPrice: 'Rp 4.995.000',
                unitNote: lang === 'en' ? '/ 3 days Hiace Premio' : '/ 3 hari Hiace Premio',
                dark: true,
                waText:
                  lang === 'en'
                    ? 'Hello Haice Medan, I want to claim promo TOBA10 (10% off 3D2N Lake Toba Hiace charter).'
                    : 'Halo Haice Medan, saya ingin klaim promo TOBA10 (Diskon 10% Paket Danau Toba 3H2M).',
              },
              {
                badge: lang === 'en' ? 'FLAT RATE · KNO TRANSFER' : 'TARIF FLAT · JEMPUT KNO',
                title: lang === 'en' ? 'Kualanamu Airport (KNO) Express' : 'Antar-Jemput Bandara Kualanamu',
                desc:
                  lang === 'en'
                    ? 'Direct private Hiace transfer between KNO Airport and Medan CBD hotels with 24/7 flight-delay standby.'
                    : 'Drop-off atau pickup privat dari Bandara KNO ke Hotel Kota Medan, termasuk pantau delay pesawat 24 jam.',
                oldPrice: 'Rp 900.000',
                newPrice: 'Rp 750.000',
                unitNote: lang === 'en' ? '/ one-way toll incl.' : '/ sekali jalan + tol',
                dark: false,
                waText:
                  lang === 'en'
                    ? 'Hello Haice Medan, I want to book the Flat Rp 750.000 Kualanamu (KNO) Airport Express transfer.'
                    : 'Halo Haice Medan, saya ingin pesan promo Flat Rp 750.000 Antar-Jemput Bandara Kualanamu (KNO).',
              },
              {
                badge: lang === 'en' ? 'UP TO 15% OFF · CORPORATE' : 'DISKON S/D 15% · KORPORAT',
                title: lang === 'en' ? 'Multi-Unit & Big Bus SHD Outing' : 'Charter Rombongan & Big Bus SHD',
                desc:
                  lang === 'en'
                    ? 'Special corporate & family gathering rates when booking 2+ Hiace units or Big Bus SHD (45 seats) with official tax invoice.'
                    : 'Harga khusus gathering kantor & rombongan keluarga untuk pemesanan 2+ unit Hiace atau Big Bus SHD lengkap faktur resmi.',
                oldPrice: 'Rp 3.800.000',
                newPrice: 'Rp 3.230.000',
                unitNote: lang === 'en' ? '/ day Big Bus SHD' : '/ hari Big Bus SHD',
                dark: false,
                waText:
                  lang === 'en'
                    ? 'Hello Haice Medan, I want to request the 15% Corporate / Multi-Unit group charter discount.'
                    : 'Halo Haice Medan, saya ingin tanya promo Diskon 15% Charter Rombongan / Korporat.',
              },
            ].map((deal) => (
              <div
                key={deal.title}
                className={`rounded-[22px] p-6 border flex flex-col justify-between gap-5 transition-all duration-300 hover:-translate-y-1 ${
                  deal.dark
                    ? 'bg-[#1d1a1c] text-white border-[#1d1a1c] shadow-[0_18px_40px_rgba(29,26,28,0.18)]'
                    : 'bg-[#fffcf9] text-[#1d1a1c] border-[#1d1a1c]/[0.09] shadow-[0_10px_28px_rgba(110,60,50,0.06)]'
                }`}
              >
                <div className="space-y-3">
                  <span
                    className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold tracking-[0.14em] uppercase ${
                      deal.dark ? 'bg-[#f39419] text-white' : 'bg-[#f7d9c6] text-[#8C431C]'
                    }`}
                  >
                    {deal.badge}
                  </span>
                  <h3 className="font-serif-display text-[22px] leading-snug">{deal.title}</h3>
                  <p className={`text-[13px] leading-relaxed ${deal.dark ? 'text-white/75' : 'text-[#5c5156]'}`}>
                    {deal.desc}
                  </p>
                </div>

                <div className={`pt-4 border-t ${deal.dark ? 'border-white/15' : 'border-black/[0.08]'} space-y-4`}>
                  <div>
                    <div className={`text-[11.5px] line-through ${deal.dark ? 'text-white/50' : 'text-[#8a7f83]'}`}>
                      {deal.oldPrice}
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-[22px] font-bold tracking-tight">{deal.newPrice}</span>
                      <span className={`text-[11.5px] ${deal.dark ? 'text-white/65' : 'text-[#8a7f83]'}`}>
                        {deal.unitNote}
                      </span>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(deal.waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full h-10 rounded-full text-[12.5px] font-semibold inline-flex items-center justify-center gap-2 transition ${
                      deal.dark
                        ? 'bg-white text-[#1d1a1c] hover:bg-[#f39419] hover:text-white'
                        : 'bg-[#1d1a1c] text-white hover:bg-[#25a25a]'
                    }`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>{lang === 'en' ? 'Claim Offer via WhatsApp' : 'Klaim Promo via WhatsApp'}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works (3-Step Booking Flow) */}
        <section className="px-[var(--side-pad)] py-8 sm:py-12">
          <div className="bg-[#f7d9c6]/45 border border-[#e6c7b4] rounded-[26px] p-6 sm:p-9">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C431C]">
                  {lang === 'en' ? 'Simple Booking Process' : 'Cara Pesan Mudah'}
                </div>
                <h2 className="font-serif-display text-[clamp(24px,2.2vw,32px)] text-[#1d1a1c] mt-1">
                  {lang === 'en' ? 'Reserve Your Hiace in 3 Easy Steps' : 'Booking Armada Praktis dalam 3 Langkah'}
                </h2>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  step: '01',
                  title: lang === 'en' ? 'Choose Your Vehicle' : 'Pilih Unit & Tanggal',
                  desc:
                    lang === 'en'
                      ? 'Browse our 8-unit fleet above, compare seat capacity, and inspect cabin photos.'
                      : 'Pilih armada sesuai jumlah penumpang di atas, bandingkan fitur kabin dan tarif.',
                },
                {
                  step: '02',
                  title: lang === 'en' ? 'Configure Route & Package' : 'Tentukan Rute & Paket',
                  desc:
                    lang === 'en'
                      ? 'Pick Medan City, Kualanamu Airport, Berastagi, or Lake Toba with Unit + Driver or All-In.'
                      : 'Pilih rute Medan, Bandara KNO, Berastagi, atau Danau Toba dengan paket Unit + Sopir atau All-In.',
                },
                {
                  step: '03',
                  title: lang === 'en' ? 'Instant WhatsApp Dispatch' : 'Konfirmasi Instan WhatsApp',
                  desc:
                    lang === 'en'
                      ? 'Receive driver details, plate number, and official booking confirmation in minutes.'
                      : 'Terima kontak sopir, nomor polisi armada, dan jadwal jemput resmi dalam hitungan menit.',
                },
              ].map((s) => (
                <div key={s.step} className="bg-[#fffcf9] rounded-[18px] p-5 border border-[#1d1a1c]/[0.07]">
                  <div className="text-[11px] font-bold tracking-[0.16em] text-[#f39419] mb-1.5">STEP {s.step}</div>
                  <h3 className="font-serif-display text-[19px] text-[#1d1a1c] mb-1.5">{s.title}</h3>
                  <p className="text-[13px] leading-relaxed text-[#5c5156]">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Haice Medan (Trust Strip) */}
        <section className="px-[var(--side-pad)] py-6 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Clock,
                title: lang === 'en' ? '24/7 Kualanamu Tracking' : 'Pantau Flight KNO 24 Jam',
                desc:
                  lang === 'en'
                    ? 'Flight delayed? Our chauffeur waits at KNO arrivals with zero extra waiting fees.'
                    : 'Pesawat delay? Sopir kami tetap siaga di kedatangan Kualanamu tanpa biaya tunggu.',
              },
              {
                icon: ShieldCheck,
                title: lang === 'en' ? 'Licensed Local Drivers' : 'Sopir Resmi & Berpengalaman',
                desc:
                  lang === 'en'
                    ? 'Fluent in Medan, Berastagi, and Lake Toba mountain routes with smooth defensive driving.'
                    : 'Menguasai medan pegunungan Berastagi, Tele, dan Parapat dengan standar keselamatan tinggi.',
              },
              {
                icon: Sparkles,
                title: lang === 'en' ? 'Sanitized Executive Cabins' : 'Kabin Bersih & Terawat',
                desc:
                  lang === 'en'
                    ? 'Deep-cleaned interiors, strong dual-blower AC, and full mechanical checks before every trip.'
                    : 'Interior wangi bebas asap rokok, AC dingin merata, dan cek mesin rutin sebelum jalan.',
              },
              {
                icon: Award,
                title: lang === 'en' ? 'Transparent Flat Rates' : 'Tarif Transparan Tanpa Biaya Tersembunyi',
                desc:
                  lang === 'en'
                    ? 'Choose Unit + Driver or All-In (Fuel & Tolls) upfront with official corporate invoicing.'
                    : 'Pilih Unit + Sopir atau Paket All-In BBM & Tol di awal lengkap dengan invoice resmi.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-5 shadow-[0_6px_20px_rgba(110,60,50,0.04)] flex flex-col gap-2.5"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#f7d9c6]/70 text-[#8C431C] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif-display text-[17.5px] text-[#1d1a1c] leading-snug">{item.title}</h3>
                  <p className="text-[12.5px] leading-relaxed text-[#5c5156]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Paket Rute Populer (4 Cards + Link to Full Route Matrix) */}
        <section id="layanan" className="px-[var(--side-pad)] py-10 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif-display text-[clamp(26px,2.45vw,36px)]">{t.routesSection.heading}</h2>
              <p className="text-[14.5px] text-[#5c5156] mt-2 max-w-xl">
                {t.routesSection.subPrefix}<strong>{t.routesSection.subStrong1}</strong>{t.routesSection.subMid}<strong>{t.routesSection.subStrong2}</strong>.
              </p>
            </div>
            <a
              href={lang === 'en' ? '/routes' : '/id/routes'}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('routes');
              }}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8C431C] hover:underline shrink-0"
            >
              <span>{lang === 'en' ? 'Explore Route Matrix' : 'Lihat Matriks Rute'}</span>
              <span>&rarr;</span>
            </a>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-7">
            {t.routesSection.items.map((r, idx) => {
              const targetUnit = FLEET[idx % FLEET.length];
              const routeHref = lang === 'en' ? `/fleet/${targetUnit.slug}` : `/id/fleet/${targetUnit.slug}`;
              return (
                <a
                  key={r.title}
                  href={routeHref}
                  onClick={(e) => {
                    e.preventDefault();
                    openFleetDetail(targetUnit);
                  }}
                  className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(110,60,50,0.05)] flex flex-col justify-between gap-4 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(110,60,50,0.1)] transition-all duration-300 group"
                >
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#8C431C]">
                      {r.badge}
                    </span>
                    <h3 className="font-serif-display text-[20px] text-[#1d1a1c] mt-2 leading-snug">{r.title}</h3>
                    <p className="text-[13px] text-[#5c5156] mt-2 leading-relaxed">{r.desc}</p>
                  </div>
                  <div className="pt-3.5 border-t border-black/[0.07] flex items-baseline justify-between">
                    <div>
                      <span className="text-[15.5px] font-semibold text-[#1d1a1c]">{r.price}</span>
                      <span className="text-[11.5px] text-[#8a7f83] ml-1">{r.unit}</span>
                    </div>
                    <span className="text-[12px] font-semibold text-[#1d1a1c] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* Testimoni */}
        <section id="testimoni" className="px-[var(--side-pad)] py-10 sm:py-16">
          <h2 className="font-serif-display text-[clamp(26px,2.45vw,36px)]">{t.reviewsSection.heading}</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-7">
            {t.reviewsSection.items.map((rev) => (
              <article key={rev.author} className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-6 shadow-[0_8px_24px_rgba(110,60,50,0.05)] flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="text-[#f39419] text-[13px] tracking-[0.2em]">★★★★★</div>
                  <p className="text-[14.5px] leading-relaxed text-[#3e373a]">{rev.quote}</p>
                </div>
                <div className="pt-3.5 border-t border-black/[0.07]">
                  <div className="text-[14px] font-semibold text-[#1d1a1c]">{rev.author}</div>
                  <div className="text-[12px] text-[#8a7f83] mt-0.5">{rev.trip}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Latest 2 Blog Guides & Stories on Home */}
        <section id="blog" className="px-[var(--side-pad)] py-10 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif-display text-[clamp(26px,2.45vw,36px)]">{t.blogSection.heading}</h2>
              <p className="text-[14.5px] text-[#5c5156] mt-2 max-w-xl">{t.blogSection.sub}</p>
            </div>
            <a
              href={lang === 'en' ? '/blog' : '/id/blog'}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('blog');
              }}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#8C431C] hover:underline shrink-0"
            >
              <span>{lang === 'en' ? 'Read All Articles' : 'Baca Semua Artikel'}</span>
              <span>&rarr;</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mt-7">
            {BLOGS.slice(0, 4).map((post) => {
              const blogHref = lang === 'en' ? `/blog/${post.slug}` : `/id/blog/${post.slug}`;
              return (
                <a
                  key={post.slug}
                  href={blogHref}
                  onClick={(e) => {
                    e.preventDefault();
                    openBlog(post.slug);
                  }}
                  className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] overflow-hidden shadow-[0_8px_24px_rgba(110,60,50,0.05)] hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(110,60,50,0.11)] transition-all duration-300 flex flex-col sm:flex-row group"
                >
                  <div className="sm:w-[42%] aspect-[16/10] sm:aspect-auto overflow-hidden bg-[#f4ece7] shrink-0">
                    <img src={post.img} alt={post.title} width={800} height={500} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8C431C] mb-1.5">
                        <span>{post.category}</span>
                        <span className="text-black/25">&middot;</span>
                        <span className="text-[#8a7f83] font-medium normal-case tracking-normal">{post.readTime}</span>
                      </div>
                      <h3 className="font-serif-display text-[19px] sm:text-[20px] leading-snug text-[#1d1a1c] mb-2 group-hover:underline">
                        {post.title}
                      </h3>
                      <p className="text-[13px] leading-relaxed text-[#5c5156] line-clamp-2">{post.excerpt}</p>
                    </div>
                    <div className="pt-3 border-t border-black/[0.07] flex items-center justify-between text-[12px] font-semibold text-[#1d1a1c]">
                      <span>{t.blogSection.readMore}</span>
                      <span className="text-[#8C431C]">{post.recommendedUnitName} &rarr;</span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* FAQ (2-Column Editorial Layout) */}
        <section id="faq" className="px-[var(--side-pad)] py-10 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
            <div className="lg:sticky lg:top-24 space-y-3">
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C431C]">
                {lang === 'en' ? 'Quick Answers' : 'Informasi Sewa'}
              </div>
              <h2 className="font-serif-display text-[clamp(26px,2.45vw,36px)] leading-tight">{t.faqSection.heading}</h2>
              <p className="text-[14px] text-[#5c5156] leading-relaxed">
                {lang === 'en'
                  ? 'Need a custom multi-day Lake Toba itinerary or corporate invoice? Chat with our Medan dispatch 24/7.'
                  : 'Butuh itinerary khusus Danau Toba atau penawaran invoice perusahaan? Hubungi tim Medan kami 24 jam.'}
              </p>
              <a
                href={`https://wa.me/${WA_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1d1a1c] hover:bg-[#25a25a] text-white px-5 py-2.5 text-[12.5px] font-semibold transition"
              >
                <MessageCircle className="w-4 h-4" />
                <span>+62 822-7750-8804</span>
              </a>
            </div>

            <div className="grid gap-3">
              {t.faqSection.items.map((item) => (
                <details key={item.q} open={'open' in item ? item.open : false} className="group bg-[#fffcf9] open:bg-white border border-[#1d1a1c]/[0.08] rounded-[16px] shadow-[0_6px_20px_rgba(120,70,60,0.04)]">
                  <summary className="px-5 py-4 text-[14.5px] sm:text-[15px] font-semibold cursor-pointer list-none flex justify-between items-center gap-4">
                    <span>{item.q}</span>
                    <span className="text-[20px] font-normal text-[#8a7f83] group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="px-5 pb-4 text-[13.5px] sm:text-[14px] leading-relaxed text-[#5c5156]">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
          </>
        )}

        {activePage === 'routes' && (
          <RoutesPageContent lang={lang} fleet={FLEET} onOpenFleetDetail={openFleetDetail} />
        )}

        {activePage === 'blog' && (
          <BlogHubPageContent
            lang={lang}
            blogs={BLOGS}
            blogFilter={blogFilter}
            setBlogFilter={setBlogFilter}
            blogPage={blogPage}
            setBlogPage={setBlogPage}
            onOpenBlog={openBlog}
          />
        )}

        {activePage === 'faq' && <FaqPageContent lang={lang} waNumber={WA_NUMBER} />}

        {activePage === 'contact' && (
          <ContactPageContent lang={lang} fleet={FLEET} waNumber={WA_NUMBER} />
        )}

        {activePage === 'terms' && <TermsPageContent lang={lang} waNumber={WA_NUMBER} />}

        {activePage === 'privacy' && <PrivacyPageContent lang={lang} waNumber={WA_NUMBER} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Layered Glass Footer */}
      <Footer lang={lang} onNavigate={navigateTo} />

      {/* Floating Compare Dock */}
      {compareIds.length > 0 && (
        <div className="fixed left-1/2 bottom-5 -translate-x-1/2 z-[960] bg-[#1d1a1c]/95 backdrop-blur-md text-white px-4 py-2.5 rounded-full flex items-center gap-3.5 shadow-2xl max-w-[calc(100%-32px)]">
          <span className="text-[13px] font-medium truncate">
            {compareIds.length === 1
              ? `${FLEET[compareIds[0]].name} — ${t.fleetSection.pickOneMore}`
              : `${FLEET[compareIds[0]].name} vs ${FLEET[compareIds[1]].name}`}
          </span>
          {compareIds.length === 2 && (
            <button
              type="button"
              onClick={() => setCompareModalOpen(true)}
              className="px-4 py-1.5 rounded-full bg-[#f39419] text-white text-[12.5px] font-bold shrink-0 cursor-pointer"
            >
              {t.fleetSection.compareBtn}
            </button>
          )}
          <button type="button" onClick={() => setCompareIds([])} className="opacity-70 hover:opacity-100 px-1 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Compare Modal */}
      {compareModalOpen && compareIds.length === 2 && (
        <div
          onClick={() => setCompareModalOpen(false)}
          className="fixed inset-0 z-[1200] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-[22px] w-full max-w-[760px] p-4 sm:p-6 shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif-display text-[24px]">{t.fleetSection.compareTitle}</h3>
              <button type="button" onClick={() => setCompareModalOpen(false)} className="w-8 h-8 rounded-full bg-[#f4ece7] inline-flex items-center justify-center cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {compareIds.map((id) => {
                const u = FLEET[id];
                return (
                  <div key={u.id}>
                    <img src={u.img} alt={u.name} className="w-full aspect-[16/10] rounded-xl object-cover mb-3" />
                    <div className="font-serif-display text-[17px] sm:text-[19px] mb-2">{u.name}</div>
                    <div className="flex flex-col sm:flex-row sm:justify-between text-[12px] sm:text-[13px] py-1.5 border-b border-black/10">
                      <span className="text-[#5c5156]">{t.fleetSection.category}</span><strong>{u.category}</strong>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between text-[12px] sm:text-[13px] py-1.5 border-b border-black/10">
                      <span className="text-[#5c5156]">{t.fleetSection.capacity}</span><strong>{u.seats}</strong>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between text-[12px] sm:text-[13px] py-1.5 border-b border-black/10">
                      <span className="text-[#5c5156]">{t.fleetSection.cabin}</span><strong>{u.cabin}</strong>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between text-[12px] sm:text-[13px] py-1.5 border-b border-black/10">
                      <span className="text-[#5c5156]">{t.fleetSection.rate}</span><strong>{u.price}</strong>
                    </div>
                    <button
                      type="button"
                      onClick={() => bookViaWa(u)}
                      className="mt-3.5 w-full h-10 rounded-full bg-[#f39419] text-white text-[13px] font-bold cursor-pointer"
                    >
                      {t.fleetSection.bookUnit}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Runway Car Detail Showcase (clicked car's own gallery) */}
      {detailUnit && (
        <CarDetailShowcase
          lang={lang}
          unit={detailUnit}
          checkinText={checkinDate ? fmtFull(checkinDate) : (lang === 'en' ? 'Dec 22, 2026' : '22 Des 2026')}
          checkoutText={checkoutDate ? fmtFull(checkoutDate) : (lang === 'en' ? 'Dec 27, 2026' : '27 Des 2026')}
          initialDays={computedDays}
          initialDateIso={computedDateIso}
          paxCount={adults + children}
          onClose={closeFleetDetail}
          onBookWa={(u, details) => bookViaWa(u, details)}
        />
      )}

      {/* Floating WhatsApp */}
      {!detailUnit && (
        <a
          href={`https://wa.me/${WA_NUMBER}?text=Halo%20Haice%20Medan%2C%20saya%20ingin%20tanya%20ketersediaan%20armada%20sewa.`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp Haice Medan"
          className="fixed right-5 bottom-5 z-[950] inline-flex items-center gap-2.5 p-3.5 sm:px-5 sm:py-3 rounded-full bg-[#1d1a1c] hover:bg-[#25a25a] text-white text-[13.5px] font-semibold shadow-2xl transition hover:-translate-y-0.5"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">{t.waFloat}</span>
        </a>
      )}
    </div>
  );
}
