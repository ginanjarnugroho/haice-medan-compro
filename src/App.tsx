import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { MapPin, Calendar, Users, Send, MessageCircle, X, ShieldCheck, Clock, Award, Sparkles, Copy, Check } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, MotionConfig, useScroll, useSpring, useTransform } from 'motion/react';
import Footer from './components/Footer';
import CookieNotice from './components/CookieNotice';
import SiteNavbar, { type ActivePage } from './components/SiteNavbar';
import {
  AboutPageContent,
  RoutesPageContent,
  BlogHubPageContent,
  FaqPageContent,
  ContactPageContent,
  TermsPageContent,
  PrivacyPageContent,
} from './components/SubPages';
import CarDetailShowcase, { type BookingDetails } from './components/CarDetailShowcase';
import BlogDetailPage from './components/BlogDetailPage';
import RouteLandingPage from './components/RouteLandingPage';
import { getFleet, type FleetItem } from './data/fleet';
import { formatBlogTimeAgo, getBlogs } from './data/blogs';
import { getRouteLanding, ROUTE_SLUGS } from './data/routeLandingPages';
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
  { slideIdx: 1, img: '/assets/card-bigbus.webp', label: 'Mini & Bus Besar' },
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

  const getPageMeta = (page: ActivePage, l: Lang): { title: string; desc: string } => {
    const routeData = getRouteLanding(page, l);
    if (routeData) {
      return { title: routeData.metaTitle, desc: routeData.metaDesc };
    }
    if (page === 'about') {
      return l === 'en'
        ? {
            title: 'About PT. INDONESIA TOUR CONNECT | Hiace Medan',
            desc: 'Official legal profile of Hiace Medan (PT. INDONESIA TOUR CONNECT, NIB 0510260076206) — licensed Toyota Hiace, chauffeur car rental & bus charter in Medan.',
          }
        : {
            title: 'Tentang Kami — PT. INDONESIA TOUR CONNECT | Hiace Medan',
            desc: 'Profil resmi Hiace Medan (PT. INDONESIA TOUR CONNECT, NIB 0510260076206) — sewa Toyota Hiace, rental mobil dengan sopir & bus pariwisata resmi di Medan.',
          };
    }
    if (page === 'routes') {
      return l === 'en'
        ? {
            title: 'Medan, Kualanamu & Lake Toba Routes Rates | Hiace Medan',
            desc: 'Transparent charter rates from Kualanamu Airport (KNO) to Medan CBD, Berastagi highlands, Parapat Lake Toba, and Samosir with travel time guide.',
          }
        : {
            title: 'Rute & Tarif Wisata Medan, KNO, Danau Toba | Hiace Medan',
            desc: 'Tarif sewa Hiace transparan dari Bandara Kualanamu (KNO) ke Kota Medan, Berastagi, Danau Toba Parapat, hingga Samosir dengan estimasi waktu.',
          };
    }
    if (page === 'blog') {
      return l === 'en'
        ? {
            title: 'Medan & Lake Toba Travel Guides & Blog | Hiace Medan',
            desc: 'Local travel itineraries, Lake Toba 3D2N road trip guides, Berastagi highlands tips, and corporate transport insights by Hiace Medan dispatch.',
          }
        : {
            title: 'Blog & Panduan Wisata Medan Danau Toba | Hiace Medan',
            desc: 'Panduan itinerary Danau Toba 3H2M, tips wisata Berastagi, transfer Bandara Kualanamu 24 jam, dan cerita perjalanan grup bersama Hiace Medan.',
          };
    }
    if (page === 'faq') {
      return l === 'en'
        ? {
            title: 'Hiace & Bus Rental FAQ & Terms Guide | Hiace Medan',
            desc: 'Clear answers on driver-included charter, fuel and toll options, Kualanamu (KNO) airport pickup, overtime rates, and 24/7 WhatsApp booking.',
          }
        : {
            title: 'FAQ & Ketentuan Sewa Hiace Bus Medan | Hiace Medan',
            desc: 'Pertanyaan umum sewa Hiace Medan: sistem sopir, paket BBM & tol, jemput Bandara Kualanamu (KNO), aturan overtime, dan cara booking 24 jam.',
          };
    }
    if (page === 'contact') {
      return l === 'en'
        ? {
            title: 'Contact Medan Dispatch & 24/7 WhatsApp | Hiace Medan',
            desc: 'Book Toyota Hiace or charter bus in Medan via 24/7 WhatsApp +62 822-7750-8804 or visit our garage at Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Percut Sei Tuan, Medan.',
          }
        : {
            title: 'Kontak Garasi Medan & WhatsApp 24 Jam | Hiace Medan',
            desc: 'Hubungi admin Hiace Medan 24 jam via WhatsApp +62 822-7750-8804 atau kunjungi garasi resmi kami di Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Percut Sei Tuan, Medan.',
          };
    }
    if (page === 'terms') {
      return l === 'en'
        ? {
            title: 'Rental Terms & Conditions — Charter Policy | Hiace Medan',
            desc: 'Read Hiace Medan rental terms covering chauffeur-included service, daily operating hours, Kualanamu flight delay guarantee, and overtime policy.',
          }
        : {
            title: 'Syarat & Ketentuan Sewa Armada Resmi | Hiace Medan',
            desc: 'Syarat & ketentuan sewa armada Hiace Medan: sistem dengan sopir, durasi harian, jaminan delay Bandara Kualanamu, dan aturan reschedule jadwal.',
          };
    }
    if (page === 'privacy') {
      return l === 'en'
        ? {
            title: 'Customer Privacy Policy & Data Safety | Hiace Medan',
            desc: 'How Hiace Medan collects and protects your reservation details, WhatsApp inquiries, and personal data without storing payment card details.',
          }
        : {
            title: 'Kebijakan Privasi & Keamanan Data Sewa | Hiace Medan',
            desc: 'Komitmen Hiace Medan dalam menjaga kerahasiaan data pemesanan, informasi penerbangan Kualanamu, dan privasi pelanggan selama perjalanan Anda.',
          };
    }
    return { title: COPY[l].metaTitle, desc: COPY[l].metaDesc };
  };

  const syncDomMeta = (title: string, desc: string, path: string) => {
    if (typeof document === 'undefined') return;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', desc);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://hiacemedan.com${path}`);
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === 'function') {
      gtag('event', 'page_view', {
        page_title: title,
        page_location: `https://hiacemedan.com${path}`,
        page_path: path,
      });
    }
  };

  const navigateTo = (page: ActivePage) => {
    setActiveBlogSlug(null);
    setDetailUnitSlug(null);
    setActivePage(page);
    if (typeof window !== 'undefined') {
      const prefix = lang === 'id' ? '/id' : '';
      const path = page === 'home' ? (lang === 'id' ? '/id' : '/') : `${prefix}/${page}`;
      window.history.pushState({ page, lang }, '', path);
      const m = getPageMeta(page, lang);
      syncDomMeta(m.title, m.desc, path);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const openBlog = (slug: string) => {
    setActiveBlogSlug(slug);
    const targetBlog = BLOGS.find((b) => b.slug === slug);
    if (typeof window !== 'undefined') {
      const path = lang === 'en' ? `/blog/${slug}` : `/id/blog/${slug}`;
      window.history.pushState({ blogSlug: slug, lang, page: activePage }, '', path);
      if (targetBlog) syncDomMeta(targetBlog.metaTitle, targetBlog.metaDesc, path);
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
      const m = getPageMeta(backPage, lang);
      syncDomMeta(m.title, m.desc, path);
    }
  };

  const openFleetDetail = (u: FleetItem) => {
    setDetailUnitSlug(u.slug);
    if (typeof window !== 'undefined') {
      const path = lang === 'en' ? `/fleet/${u.slug}` : `/id/fleet/${u.slug}`;
      window.history.pushState({ fleetSlug: u.slug, lang, page: activePage }, '', path);
      const uTitle = lang === 'en' ? `${u.name} Rental Medan (${u.seats})` : `Sewa ${u.name} Medan (${u.seats})`;
      const uDesc =
        lang === 'en'
          ? `Book ${u.name} (${u.seats}) in Medan & Lake Toba from ${u.price}/day with driver. ${u.cabin}.`
          : `Sewa ${u.name} (${u.seats}) di Medan & Danau Toba mulai ${u.price}/hari dengan sopir. ${u.cabin}.`;
      syncDomMeta(uTitle, uDesc, path);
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
      if (activeBlog) {
        syncDomMeta(activeBlog.metaTitle, activeBlog.metaDesc, path);
      } else {
        const m = getPageMeta(activePage, lang);
        syncDomMeta(m.title, m.desc, path);
      }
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
        const nextUnit = getFleet(next).find((u) => u.slug === detailUnitSlug);
        const path = `${prefix}/fleet/${detailUnitSlug}`;
        window.history.pushState({}, '', path);
        if (nextUnit) {
          const uTitle = next === 'en' ? `${nextUnit.name} Rental Medan (${nextUnit.seats})` : `Sewa ${nextUnit.name} Medan (${nextUnit.seats})`;
          const uDesc =
            next === 'en'
              ? `Book ${nextUnit.name} (${nextUnit.seats}) in Medan & Lake Toba from ${nextUnit.price}/day with driver. ${nextUnit.cabin}.`
              : `Sewa ${nextUnit.name} (${nextUnit.seats}) di Medan & Danau Toba mulai ${nextUnit.price}/hari dengan sopir. ${nextUnit.cabin}.`;
          syncDomMeta(uTitle, uDesc, path);
        }
      } else if (nextSlug && nextBlogs[currentIdx]) {
        const path = `${prefix}/blog/${nextSlug}`;
        window.history.pushState({}, '', path);
        syncDomMeta(nextBlogs[currentIdx].metaTitle, nextBlogs[currentIdx].metaDesc, path);
      } else {
        const path = activePage === 'home' ? (next === 'id' ? '/id' : '/') : `${prefix}/${activePage}`;
        window.history.pushState({}, '', path);
        const m = getPageMeta(activePage, next);
        syncDomMeta(m.title, m.desc, path);
      }
    }
  };

  const toggleLanguage = () => switchLanguage(lang === 'id' ? 'en' : 'id');
  const [navSolid, setNavSolid] = useState(false);
  const { scrollYProgress } = useScroll();
  const scrollScaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });
  const ornamentY = useTransform(scrollYProgress, [0, 0.45], [0, -28]);
  const [heroReady, setHeroReady] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [captionVisible, setCaptionVisible] = useState(false);
  const [heroExtraMounted, setHeroExtraMounted] = useState(false);
  const [vw, setVw] = useState(1280);
  const [heroH, setHeroH] = useState(800);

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
  const [paxFilterActive, setPaxFilterActive] = useState(false);
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [blogFilter, setBlogFilter] = useState<'all' | 'guides' | 'stories'>('all');
  const [blogPage, setBlogPage] = useState(1);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [activePromoCode, setActivePromoCode] = useState<string | null>(null);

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
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href*="wa.me"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
      if (typeof gtag === 'function') {
        gtag('event', 'generate_lead', {
          event_category: 'whatsapp',
          event_label: anchor.href,
          page_path: window.location.pathname,
        });
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname;
      const isId = p === '/id' || p.startsWith('/id/');
      const nextLang: Lang = isId ? 'id' : 'en';
      const blogMatch = p.match(/^\/(?:id\/)?blog\/([^/]+)\/?$/);
      const fleetMatch = p.match(/^\/(?:id\/)?fleet\/([^/]+)\/?$/);
      const pageMatch = p.match(
        /^\/(?:id\/)?(about|routes|blog|faq|contact|terms|privacy|medan-car-rental|kualanamu-airport-transfer|medan-to-lake-toba-hiace|medan-to-berastagi-hiace|charter-bus-medan)\/?$/,
      );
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
    const t3 = setTimeout(() => setHeroExtraMounted(true), 2500);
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
      clearTimeout(t3);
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
      const promoLine = details.promoCode ? `\n• Promo: *${details.promoCode}*` : '';
      const notesLine = details.notes ? `\n• ${isEn ? 'Notes' : 'Catatan'}: ${details.notes}` : '';
      const msg = isEn
        ? `Hello Hiace Medan, I would like to book:\n• Unit: *${u.name}*\n• Route: *${details.route}*\n• Package: *${pkgLabel}*\n• Pickup Date: *${details.date}*\n• Duration: *${details.days} days*\n• Passengers: *${details.pax} pax*${promoLine}\n• Est. Total: *${details.totalStr}*${notesLine}\nPlease confirm availability.`
        : `Halo Hiace Medan, saya ingin booking:\n• Unit: *${u.name}*\n• Rute: *${details.route}*\n• Paket: *${pkgLabel}*\n• Tanggal Jemput: *${details.date}*\n• Durasi: *${details.days} hari*\n• Penumpang: *${details.pax} orang*${promoLine}\n• Estimasi Total: *${details.totalStr}*${notesLine}\nMohon info ketersediaannya.`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      return;
    }
    const s = checkinDate ? fmtFull(checkinDate) : (isEn ? 'Dec 22, 2026' : '22 Des 2026');
    const e = checkoutDate ? fmtFull(checkoutDate) : (isEn ? 'Dec 27, 2026' : '27 Des 2026');
    const msg = isEn
      ? `Hello Hiace Medan, I would like to book *${u.name}* (${u.price}/day) for *${s}* to *${e}*, *${adults + children} passengers*. Please confirm availability.`
      : `Halo Hiace Medan, saya ingin booking *${u.name}* (${u.price}/hari) untuk tanggal *${s}* s/d *${e}*, jumlah penumpang *${adults + children} orang*.\nMohon info ketersediaannya.`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  const toggleCompare = (id: number) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      const next = prev.length >= 2 ? prev.slice(1) : [...prev];
      return [...next, id];
    });
  };

  const totalPax = adults + children;
  const filteredFleet = FLEET.filter((u) => {
    if (activeGroup !== 'all' && u.group !== activeGroup) return false;
    if (!paxFilterActive) return true;
    const cap = parseInt(u.seats, 10) || 12;
    if (cap < totalPax) return false;
    if (totalPax <= 6) return cap <= 14;
    if (totalPax <= 14) return cap <= 19;
    return true;
  });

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
            initialPromoCode={activePromoCode}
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
        initialPromoCode={activePromoCode}
        paxCount={adults + children}
        onClose={closeFleetDetail}
        onBookWa={(u, details) => bookViaWa(u, details)}
      />
    );
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col">
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollScaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#f39419] via-[#e26d24] to-[#8C431C] origin-left z-[1100] pointer-events-none"
      />
      <SiteNavbar
        lang={lang}
        activePage={activePage}
        solid={activePage !== 'home' || navSolid || Boolean(detailUnit)}
        onNavigate={navigateTo}
        onToggleLanguage={toggleLanguage}
        waNumber={WA_NUMBER}
      />

      <main className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: 'spring', bounce: 0.08, visualDuration: 0.34 }}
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
                  {(idx === 0 || heroExtraMounted || currentSlide === idx) && (
                    idx === 0 ? (
                      <picture className="w-full h-full block">
                        <source media="(max-width: 767px)" srcSet="/assets/hero-hiace-mobile.webp" />
                        <img
                          src={s.src}
                          alt={t.heroSlides[idx].alt}
                          width={1600}
                          height={894}
                          className="w-full h-full object-cover block select-none"
                          style={{ objectPosition: s.pos }}
                          loading="eager"
                          decoding="sync"
                          fetchPriority="high"
                        />
                      </picture>
                    ) : (
                      <img
                        src={s.src}
                        alt={t.heroSlides[idx].alt}
                        width={1600}
                        height={894}
                        className="w-full h-full object-cover block select-none"
                        style={{ objectPosition: s.pos }}
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                      />
                    )
                  )}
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
                        {wi < t.heroSlides[0].words.length - 1 ? ' ' : ''}
                      </span>
                    ))}
                    <span className="sr-only">
                      {lang === 'en' ? ' — Luxury Van & Car Rental' : ' — Rental Mobil & Bus Wisata'}
                    </span>
                  </h1>
                )}
                {idx === 1 && (
                  <p className="hm-slide-title" aria-hidden={currentSlide !== 1}>
                    {t.heroSlides[1].words.map((w, wi) => (
                      <span key={w} className="hm-word-mask mr-[0.22em]">
                        <span className="hm-word" style={{ transitionDelay: `${wi * 70}ms` }}>{w}</span>
                      </span>
                    ))}
                  </p>
                )}
                {idx === 2 && (
                  <p className="hm-slide-title" aria-hidden={currentSlide !== 2}>
                    <span className="hm-word-mask"><span className="hm-word">{t.heroSlides[2].words[0]}</span></span><br />
                    <span className="hm-word-mask"><span className="hm-word">{t.heroSlides[2].words[1]}</span></span>
                  </p>
                )}
              </article>
            ))}
          </div>

          <div
            ref={mistRef}
            className="absolute -top-[10%] -bottom-[10%] w-[34vw] z-[5] pointer-events-none opacity-0 blur-[10px]"
            style={{ background: 'radial-gradient(ellipse at center, rgba(255,236,226,.75) 0%, rgba(255,236,226,.32) 45%, transparent 72%)' }}
          />

          {/* Volumetric Clouds (pure CSS mist — zero external image blocking LCP) */}
          <div ref={cloudBottomRef} className="absolute -left-[4%] -right-[4%] -bottom-[6%] h-[78%] z-[7] pointer-events-none mix-blend-screen">
            <div
              className="hm-cloud-back absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(ellipse 68% 48% at 22% 88%, rgba(255,250,246,0.72) 0%, rgba(255,250,246,0) 70%), radial-gradient(ellipse 72% 50% at 78% 84%, rgba(255,244,235,0.68) 0%, rgba(255,244,235,0) 72%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
                maskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
              }}
            />
            <div
              className="hm-cloud-front absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(ellipse 60% 42% at 50% 92%, rgba(255,252,249,0.75) 0%, rgba(255,252,249,0) 72%)',
                WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
                maskImage: 'linear-gradient(to bottom, transparent 0%, #000 38%)',
              }}
            />
          </div>

          <div ref={cloudTopRef} className="absolute -left-[4%] -right-[4%] -top-[30%] h-[80%] z-[8] pointer-events-none mix-blend-screen opacity-0">
            <div
              className="absolute inset-0 -scale-y-100"
              style={{
                backgroundImage:
                  'radial-gradient(ellipse 75% 48% at 50% 88%, rgba(255,250,246,0.65) 0%, rgba(255,250,246,0) 72%)',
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
                <p className="font-light text-[clamp(26px,2.75vw,40px)] leading-[1.08] drop-shadow mb-2 whitespace-nowrap">
                  {t.captions[currentSlide].title}
                </p>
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
                  <div className="text-[12px] sm:text-[13px] text-[#685d61] truncate">{t.search.citySub}</div>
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
                  <div className={`text-[12px] sm:text-[13px] truncate ${checkinDate ? 'text-[#1d1a1c] font-medium' : 'text-[#685d61]'}`}>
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
                  <div className={`text-[12px] sm:text-[13px] truncate ${checkoutDate ? 'text-[#1d1a1c] font-medium' : 'text-[#685d61]'}`}>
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
                  setPaxFilterActive(true);
                  setActiveGroup('all');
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
                  <div className="grid grid-cols-7 justify-center text-center text-[11px] font-semibold text-[#685d61] pb-1.5">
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
                      <div className="text-[12px] text-[#685d61]">{t.search.adultsSub}</div>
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
                      <div className="text-[12px] text-[#685d61]">{t.search.childrenSub}</div>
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

        {/* Complete Fleet Grid on Home — SIXT-inspired spacious layout + corner transport route ornament */}
        <section id="armada" className="relative overflow-hidden z-[15] bg-gradient-to-b from-[#f7d9c6] via-[#fbf0e8] to-[#faf9f6] pt-14 sm:pt-20 px-[var(--side-pad)] pb-16 sm:pb-24">
          <div aria-hidden="true" className="pointer-events-none select-none absolute inset-0 overflow-hidden">
            <div
              className="absolute -top-24 -right-24 w-[440px] h-[440px] rounded-full opacity-55"
              style={{ background: 'radial-gradient(circle, rgba(243,148,25,0.16) 0%, rgba(243,148,25,0.03) 48%, transparent 72%)' }}
            />
            {/* Transport-themed corner highway & route pin ornament with scroll parallax & GPS pulse */}
            <motion.div
              style={{ y: ornamentY }}
              initial={{ opacity: 0, x: 28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ type: 'spring', bounce: 0.14, visualDuration: 0.55 }}
              className="hidden sm:block absolute top-2 right-0 w-[390px] md:w-[480px] text-[#8C431C]"
            >
              <svg viewBox="0 0 460 220" fill="none" className="w-full h-auto opacity-[0.42]">
                <motion.path
                  d="M90 -10 C 170 70, 260 45, 470 155"
                  stroke="currentColor"
                  strokeWidth="22"
                  strokeLinecap="round"
                  strokeOpacity="0.28"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.path
                  d="M90 -10 C 170 70, 260 45, 470 155"
                  stroke="#fffcf9"
                  strokeWidth="2.5"
                  strokeDasharray="10 10"
                  animate={{ strokeDashoffset: [0, -40] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
                />
                {/* Route nodes: Medan -> KNO -> Toba */}
                <circle cx="155" cy="40" r="6" fill="currentColor" />
                <circle cx="290" cy="78" r="8" fill="#f39419" />
                <motion.circle
                  cx="290"
                  cy="78"
                  r="15"
                  stroke="#f39419"
                  strokeWidth="2"
                  style={{ transformOrigin: '290px 78px' }}
                  animate={{ scale: [0.85, 1.9], opacity: [0.85, 0] }}
                  transition={{ duration: 2.0, repeat: Infinity, ease: 'easeOut' }}
                />
                <circle cx="405" cy="122" r="6" fill="currentColor" />
              </svg>
              {/* Layered floating Hiace icon with subtle suspension tilt */}
              <motion.div
                animate={{ y: [0, -5, 0], x: [0, 6, 0], rotate: [-1.5, 1.5, -1.5] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-[40px] right-[124px] w-[88px] text-[#8C431C]/55 drop-shadow-[0_10px_14px_rgba(140,67,28,0.18)]"
              >
                <svg viewBox="0 0 120 44" fill="none" className="w-full h-auto">
                  <path
                    d="M8 29V15c0-3.5 2.5-6.5 6-7l14-3h54c6 0 11.5 3 15.5 8l9 7c3.8 1.8 6.5 4.5 6.5 8.5V33H8v-4Z"
                    fill="currentColor"
                  />
                  <path d="M26 10h22v9H21l5-9Zm26 0h23l10 9H52v-9Z" fill="#fbf0e8" fillOpacity="0.92" />
                  <circle cx="30" cy="33" r="6.5" fill="#1d1a1c" fillOpacity="0.38" />
                  <circle cx="91" cy="33" r="6.5" fill="#1d1a1c" fillOpacity="0.38" />
                </svg>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.45 }}
            className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
          >
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">
                {lang === 'en' ? 'OUR FLEET' : 'PILIHAN ARMADA'}
              </div>
              <h2 className="text-[clamp(28px,2.8vw,40px)] font-extrabold tracking-[-0.025em] text-[#1d1a1c] mt-1 leading-tight">
                {lang === 'en' ? 'Hiace Medan & Luxury Van Fleet' : 'Pilihan Armada Sewa Hiace Medan'}
              </h2>
              <p className="text-[14.5px] leading-relaxed text-[#5c5156] mt-2.5 max-w-3xl">
                {lang === 'en' ? (
                  <>
                    <strong>Hiace Medan</strong> is your licensed Hiace rental Medan specialist providing chauffeur-driven Hiace vans, tour buses, and{' '}
                    <a href="/medan-car-rental" onClick={(e) => { e.preventDefault(); navigateTo('medan-car-rental'); }} className="font-semibold text-[#8C431C] underline">
                      Medan car rental with driver
                    </a>{' '}
                    across North Sumatra. We operate 24/7{' '}
                    <a href="/kualanamu-airport-transfer" onClick={(e) => { e.preventDefault(); navigateTo('kualanamu-airport-transfer'); }} className="font-semibold text-[#8C431C] underline">
                      Kualanamu Airport transfer
                    </a>
                    ,{' '}
                    <a href="/medan-to-lake-toba-hiace" onClick={(e) => { e.preventDefault(); navigateTo('medan-to-lake-toba-hiace'); }} className="font-semibold text-[#8C431C] underline">
                      Medan to Lake Toba Hiace charter
                    </a>{' '}
                    and Berastagi trips, plus{' '}
                    <a href="/charter-bus-medan" onClick={(e) => { e.preventDefault(); navigateTo('charter-bus-medan'); }} className="font-semibold text-[#8C431C] underline">
                      Medan tour bus charter
                    </a>{' '}
                    for 6–45 passengers (Unit + Driver or All-In Fuel &amp; Tolls) from Rp 950,000/day.
                  </>
                ) : (
                  <>
                    <strong>Hiace Medan</strong> adalah layanan sewa Hiace, bus pariwisata, dan{' '}
                    <a href="/id/medan-car-rental" onClick={(e) => { e.preventDefault(); navigateTo('medan-car-rental'); }} className="font-semibold text-[#8C431C] underline">
                      rental mobil Medan dengan sopir
                    </a>{' '}
                    di Sumatera Utara. Kami melayani{' '}
                    <a href="/id/kualanamu-airport-transfer" onClick={(e) => { e.preventDefault(); navigateTo('kualanamu-airport-transfer'); }} className="font-semibold text-[#8C431C] underline">
                      transfer Bandara Kualanamu 24 jam
                    </a>
                    ,{' '}
                    <a href="/id/medan-to-lake-toba-hiace" onClick={(e) => { e.preventDefault(); navigateTo('medan-to-lake-toba-hiace'); }} className="font-semibold text-[#8C431C] underline">
                      sewa Hiace Medan ke Danau Toba
                    </a>{' '}
                    dan Berastagi, serta{' '}
                    <a href="/id/charter-bus-medan" onClick={(e) => { e.preventDefault(); navigateTo('charter-bus-medan'); }} className="font-semibold text-[#8C431C] underline">
                      sewa bus pariwisata Medan
                    </a>{' '}
                    untuk 6–45 penumpang dengan pilihan Unit + Sopir atau All-In BBM &amp; Tol mulai Rp 950.000/hari.
                  </>
                )}
              </p>
            </div>
          </motion.div>

          <LayoutGroup id="fleet-tabs">
          <div className="flex gap-2.5 overflow-x-auto pb-2 mb-6 -mx-1 px-1">
            {(['all', 'Hiace', 'Mini Bus', 'Bus Besar', 'Mobil Premium'] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setActiveGroup(g)}
                className={`relative shrink-0 min-h-[40px] px-4 py-2 rounded-full text-[13px] font-semibold border transition-colors cursor-pointer ${
                  activeGroup === g
                    ? 'text-white border-[#1d1a1c]'
                    : 'bg-white/65 text-[#5c5156] border-black/10 hover:bg-white'
                }`}
              >
                {activeGroup === g && (
                  <motion.span
                    layoutId="fleet-filter-pill"
                    transition={{ type: 'spring', bounce: 0.15, visualDuration: 0.28 }}
                    className="absolute inset-0 rounded-full bg-[#1d1a1c]"
                  />
                )}
                <span className="relative z-10">
                  {g === 'all'
                    ? t.fleetSection.all
                    : g === 'Hiace'
                      ? t.fleetSection.hiace
                      : g === 'Bus Besar' && lang === 'en'
                        ? 'Big Bus SHD'
                        : g === 'Mobil Premium' && lang === 'en'
                          ? 'Luxury Cars'
                          : g}
                </span>
              </button>
            ))}
          </div>
          </LayoutGroup>

          {paxFilterActive && (
            <div className="mb-6 mr-3 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#fffcf9] border border-[#1d1a1c]/15 text-[#1d1a1c] text-[12.5px] font-semibold shadow-sm">
              <Users className="w-3.5 h-3.5 text-[#8C431C]" />
              <span>
                {lang === 'en'
                  ? `Showing best vehicles for ${totalPax} guests`
                  : `Menampilkan unit ideal untuk ${totalPax} penumpang`}
              </span>
              <button
                type="button"
                onClick={() => setPaxFilterActive(false)}
                aria-label="Clear passenger filter"
                className="text-[#8C431C] hover:underline cursor-pointer"
              >
                {lang === 'en' ? 'Show all' : 'Semua unit'}
              </button>
            </div>
          )}

          {activePromoCode && (
            <div className="mb-6 inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#1d1a1c] text-white text-[12.5px] font-semibold shadow-md">
              <span className="text-[#f39419]">★</span>
              <span>
                {lang === 'en'
                  ? `Coupon ${activePromoCode} active — select any vehicle below to apply`
                  : `Kupon ${activePromoCode} aktif — pilih armada di bawah untuk langsung pakai`}
              </span>
              <button
                type="button"
                onClick={() => setActivePromoCode(null)}
                aria-label="Remove active coupon"
                className="opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          <motion.div layout className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            <AnimatePresence mode="popLayout" initial={false}>
              {filteredFleet.map((u) => {
                const isPicked = compareIds.includes(u.id);
                const fleetHref = lang === 'en' ? `/fleet/${u.slug}` : `/id/fleet/${u.slug}`;
                return (
                  <motion.article
                    layout="position"
                    key={u.id}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.32 }}
                    onClick={() => openFleetDetail(u)}
                    className="bg-[#fffcf9] rounded-[18px] overflow-hidden border border-[#1d1a1c]/[0.08] shadow-[0_8px_24px_rgba(110,60,50,.06)] hover:shadow-[0_18px_40px_rgba(110,60,50,.12)] transition-shadow duration-300 group flex flex-col cursor-pointer"
                  >
                  <div className="block flex-1">
                    <div className="aspect-[16/11] overflow-hidden bg-[#f4ece7]">
                      <img
                        src={u.img}
                        alt={u.name}
                        width={800}
                        height={550}
                        loading="lazy"
                        decoding="async"
                        fetchPriority="low"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 sm:p-5 pb-0 sm:pb-0">
                      <div className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#685d61]">
                        {u.category} &middot; {u.seats}
                      </div>
                      <p className="font-serif-display text-[20px] sm:text-[21px] text-[#1d1a1c] leading-snug mt-1">
                        <a
                          href={fleetHref}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            openFleetDetail(u);
                          }}
                          className="group-hover:underline"
                        >
                          {u.name}
                        </a>
                      </p>
                      <p className="text-[12.5px] text-[#5c5156] mt-1 line-clamp-1">
                        {u.cabin}
                      </p>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 pt-3.5 sm:pt-3.5 mt-4 border-t border-black/[0.07] flex items-center justify-between gap-2">
                    <div>
                      <span className="text-[15px] font-semibold text-[#1d1a1c]">{u.price}</span>
                      <span className="text-[11px] text-[#685d61]">{t.fleetSection.perDay}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompare(u.id);
                        }}
                        className={`text-[11.5px] font-semibold transition cursor-pointer ${
                          isPicked ? 'text-[#8C431C]' : 'text-[#685d61] hover:text-[#1d1a1c]'
                        }`}
                      >
                        {isPicked ? t.fleetSection.picked : t.fleetSection.compare}
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openFleetDetail(u);
                        }}
                        aria-label={`View ${u.name}`}
                        className="text-[12px] font-semibold text-[#1d1a1c] group-hover:translate-x-0.5 transition-transform cursor-pointer"
                      >
                        &rarr;
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Coupon Promo Discounts (Ticket Style) */}
        <section id="promo" className="bg-[#faf9f6] px-[var(--side-pad)] py-14 sm:py-22">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.45 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
          >
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">
                {lang === 'en' ? 'LIMITED VOUCHERS' : 'KUPON PROMO'}
              </div>
              <h2 className="text-[clamp(28px,2.8vw,40px)] font-extrabold tracking-[-0.025em] text-[#1d1a1c] mt-1 leading-tight">
                {lang === 'en' ? 'Medan rental promos & airport transfer deals' : 'Promo sewa Hiace & transfer Kualanamu'}
              </h2>
            </div>
            <p className="text-[14px] text-[#5c5156] max-w-sm">
              {lang === 'en'
                ? 'Copy a promo code or claim directly with our 24/7 WhatsApp team.'
                : 'Salin kode kupon atau langsung klaim ke admin WhatsApp 24 jam.'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                code: 'TOBA10',
                discount: lang === 'en' ? '10% OFF' : 'DISKON 10%',
                tag: lang === 'en' ? 'MULTI-DAY CHARTER' : 'SEWA 3+ HARI',
                title: lang === 'en' ? 'Lake Toba & Samosir 3D2N' : 'Paket Danau Toba 3H2M',
                desc:
                  lang === 'en'
                    ? 'Applies to Hiace Premio Luxury & Commuter + free KNO pickup.'
                    : 'Berlaku untuk Hiace Premio Luxury & Commuter + gratis jemput KNO.',
                dark: true,
                waText:
                  lang === 'en'
                    ? 'Hello Hiace Medan, I want to apply coupon TOBA10 (10% OFF 3D2N Lake Toba charter).'
                    : 'Halo Hiace Medan, saya ingin pakai kupon TOBA10 (Diskon 10% Paket Danau Toba 3H2M).',
              },
              {
                code: 'KNO750',
                discount: lang === 'en' ? 'FLAT Rp 750K' : 'FLAT Rp 750RB',
                tag: lang === 'en' ? 'AIRPORT EXPRESS' : 'TRANSFER BANDARA',
                title: lang === 'en' ? 'Kualanamu (KNO) – Medan' : 'Bandara Kualanamu – Medan',
                desc:
                  lang === 'en'
                    ? 'Private one-way Hiace transfer, toll included, 24/7 flight tracking.'
                    : 'Antar-jemput privat sekali jalan termasuk tol & pantau delay pesawat.',
                dark: false,
                waText:
                  lang === 'en'
                    ? 'Hello Hiace Medan, I want to apply coupon KNO750 (Flat Rp 750K Kualanamu transfer).'
                    : 'Halo Hiace Medan, saya ingin pakai kupon KNO750 (Flat Rp 750rb Jemput Kualanamu).',
              },
              {
                code: 'CORP15',
                discount: lang === 'en' ? 'UP TO 15% OFF' : 'HEMAT S/D 15%',
                tag: lang === 'en' ? 'GROUP & CORPORATE' : 'GRUP & KORPORAT',
                title: lang === 'en' ? 'Multi-Unit & Big Bus SHD' : 'Charter Rombongan & Bus SHD',
                desc:
                  lang === 'en'
                    ? 'Book 2+ Hiace units or 45-seat Big Bus SHD with official tax invoice.'
                    : 'Pesan 2+ unit Hiace atau Big Bus SHD 45 kursi lengkap faktur resmi.',
                dark: false,
                waText:
                  lang === 'en'
                    ? 'Hello Hiace Medan, I want to apply coupon CORP15 (15% OFF Group / Corporate charter).'
                    : 'Halo Hiace Medan, saya ingin pakai kupon CORP15 (Diskon s/d 15% Charter Grup).',
              },
            ].map((coupon, idx) => {
              const isCopied = copiedCode === coupon.code;
              return (
                <motion.div
                  key={coupon.code}
                  initial={{ opacity: 0, y: 28, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', bounce: 0.18, visualDuration: 0.42, delay: idx * 0.08 }}
                  className={`relative rounded-[22px] overflow-hidden border flex flex-col justify-between transition-shadow duration-300 ${
                    coupon.dark
                      ? 'bg-[#1d1a1c] text-white border-[#1d1a1c] shadow-[0_18px_40px_rgba(29,26,28,0.18)]'
                      : 'bg-[#fffcf9] text-[#1d1a1c] border-[#1d1a1c]/[0.1] shadow-[0_10px_28px_rgba(110,60,50,0.06)]'
                  }`}
                >
                  {/* Top Half of Coupon */}
                  <div className="p-6 sm:p-7 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-bold tracking-[0.16em] uppercase px-2.5 py-1 rounded-full ${
                          coupon.dark ? 'bg-white/15 text-[#f7d9c6]' : 'bg-[#f7d9c6] text-[#8C431C]'
                        }`}
                      >
                        {coupon.tag}
                      </span>
                      <span className={`text-[11px] font-bold tracking-[0.12em] uppercase ${coupon.dark ? 'text-[#f8b255]' : 'text-[#8C431C]'}`}>
                        {lang === 'en' ? 'VERIFIED' : 'AKTIF'}
                      </span>
                    </div>
                    <div className="text-[30px] sm:text-[34px] font-extrabold tracking-[-0.03em] leading-none pt-1">
                      {coupon.discount}
                    </div>
                    <p className="text-[17px] font-bold tracking-tight">{coupon.title}</p>
                    <p className={`text-[13px] leading-relaxed ${coupon.dark ? 'text-white/75' : 'text-[#5c5156]'}`}>
                      {coupon.desc}
                    </p>
                  </div>

                  {/* Perforated Tear Line with Side Notches */}
                  <div className="relative flex items-center px-6">
                    <span
                      aria-hidden="true"
                      className="w-5 h-5 rounded-full bg-[#faf9f6] border border-[#1d1a1c]/[0.1] -ml-8.5 shrink-0"
                    />
                    <div
                      className={`w-full border-t-2 border-dashed ${
                        coupon.dark ? 'border-white/20' : 'border-black/15'
                      }`}
                    />
                    <span
                      aria-hidden="true"
                      className="w-5 h-5 rounded-full bg-[#faf9f6] border border-[#1d1a1c]/[0.1] -mr-8.5 shrink-0"
                    />
                  </div>

                  {/* Bottom Half: Copyable Code + Claim CTA */}
                  <div className="p-6 sm:p-7 pt-5 flex flex-col gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] uppercase tracking-[0.14em] font-semibold ${coupon.dark ? 'text-white/60' : 'text-[#685d61]'}`}>
                        {lang === 'en' ? 'Promo Code' : 'Kode Kupon'}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          if (typeof navigator !== 'undefined' && navigator.clipboard) {
                            navigator.clipboard.writeText(coupon.code);
                          }
                          setCopiedCode(coupon.code);
                          setTimeout(() => setCopiedCode(null), 2000);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-dashed text-[12.5px] font-extrabold tracking-[0.14em] transition cursor-pointer ${
                          coupon.dark
                            ? 'border-[#f39419]/60 bg-white/10 text-white hover:bg-white/20'
                            : 'border-[#8C431C]/40 bg-[#f7d9c6]/45 text-[#1d1a1c] hover:bg-[#f7d9c6]'
                        }`}
                      >
                        <span>{coupon.code}</span>
                        {isCopied ? <Check className="w-3.5 h-3.5 text-[#25a25a]" /> : <Copy className="w-3.5 h-3.5 opacity-70" />}
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setActivePromoCode(coupon.code);
                          document.getElementById('armada')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className={`min-h-[44px] px-3 rounded-full text-[12px] font-bold inline-flex items-center justify-center transition cursor-pointer ${
                          coupon.dark
                            ? 'bg-[#f39419] text-[#1d1a1c] hover:bg-white hover:text-[#1d1a1c]'
                            : 'bg-[#1d1a1c] text-white hover:bg-[#25a25a]'
                        }`}
                      >
                        {lang === 'en' ? 'Apply to Fleet' : 'Pakai ke Armada'}
                      </button>
                      <a
                        href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(coupon.waText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`min-h-[44px] px-3 rounded-full text-[12px] font-bold inline-flex items-center justify-center gap-1.5 border transition ${
                          coupon.dark
                            ? 'border-white/25 text-white hover:bg-white/10'
                            : 'border-[#1d1a1c]/20 text-[#1d1a1c] hover:bg-black/5'
                        }`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* How It Works — Bold Charcoal Contrast Band (SIXT style) */}
        <section className="bg-[#1d1a1c] text-white px-[var(--side-pad)] py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.45 }}
            className="max-w-xl mb-12"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f39419]">
              {lang === 'en' ? 'HOW IT WORKS' : 'CARA SEWA'}
            </div>
            <h2 className="text-[clamp(28px,2.8vw,40px)] font-extrabold tracking-[-0.025em] text-white mt-1 leading-tight">
              {lang === 'en' ? 'How to rent a Hiace in Medan' : 'Cara sewa Hiace di Medan'}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {[
              {
                step: '01',
                title: lang === 'en' ? 'Pick your vehicle.' : 'Pilih unit.',
                desc:
                  lang === 'en'
                    ? 'Compare 10 maintained units and inspect cabin photos.'
                    : 'Bandingkan 10 armada terawat lengkap dengan foto kabin.',
              },
              {
                step: '02',
                title: lang === 'en' ? 'Set route & package.' : 'Atur rute & paket.',
                desc:
                  lang === 'en'
                    ? 'Choose Unit + Driver or All-In (fuel & tolls included).'
                    : 'Pilih paket Unit + Sopir atau All-In BBM & tol.',
              },
              {
                step: '03',
                title: lang === 'en' ? 'Confirm on WhatsApp.' : 'Konfirmasi instan.',
                desc:
                  lang === 'en'
                    ? 'Get driver contact and plate number in minutes.'
                    : 'Terima kontak sopir dan nomor polisi dalam hitungan menit.',
              },
            ].map((s, idx) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ type: 'spring', bounce: 0.14, visualDuration: 0.45, delay: idx * 0.1 }}
                className="space-y-3 border-t border-white/15 pt-6"
              >
                <motion.div
                  initial={{ scale: 0.75, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ type: 'spring', bounce: 0.25, visualDuration: 0.4, delay: idx * 0.1 + 0.08 }}
                  className="text-[36px] font-extrabold tracking-tight text-[#f39419] leading-none inline-block origin-left"
                >
                  {s.step}
                </motion.div>
                <p className="text-[20px] font-bold tracking-tight text-white">{s.title}</p>
                <p className="text-[14px] leading-relaxed text-white/75">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Why Hiace Medan — Warm Sand Surface */}
        <section className="bg-[#f4ece6] px-[var(--side-pad)] py-16 sm:py-22">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.45 }}
            className="max-w-xl mb-10"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">
              {lang === 'en' ? 'WHY HIACE MEDAN' : 'KEUNGGULAN KAMI'}
            </div>
            <h2 className="text-[clamp(28px,2.8vw,40px)] font-extrabold tracking-[-0.025em] text-[#1d1a1c] mt-1 leading-tight">
              {lang === 'en' ? 'Built for North Sumatra roads.' : 'Standar perjalanan Sumatra Utara.'}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              {
                icon: Clock,
                title: lang === 'en' ? '24/7 Flight Tracking' : 'Pantau Flight 24 Jam',
                desc:
                  lang === 'en'
                    ? 'Free waiting time at Kualanamu (KNO) if your flight is delayed.'
                    : 'Gratis biaya tunggu di Kualanamu jika penerbangan delay.',
              },
              {
                icon: ShieldCheck,
                title: lang === 'en' ? 'Mountain-Trained Drivers' : 'Sopir Hafal Rute Toba',
                desc:
                  lang === 'en'
                    ? 'Licensed chauffeurs experienced in Berastagi & Lake Toba.'
                    : 'Berpengalaman di rute Berastagi, Tele, dan Parapat.',
              },
              {
                icon: Sparkles,
                title: lang === 'en' ? 'Sanitized Cabins' : 'Kabin Bersih & Wangi',
                desc:
                  lang === 'en'
                    ? 'Fresh interiors, cold dual-blower AC, and routine service.'
                    : 'Interior bersih bebas asap rokok dengan AC dingin merata.',
              },
              {
                icon: Award,
                title: lang === 'en' ? 'No Hidden Fees' : 'Harga Jelas di Awal',
                desc:
                  lang === 'en'
                    ? 'Transparent rates upfront with official corporate invoicing.'
                    : 'Tarif transparan sejak awal lengkap dengan invoice resmi.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', bounce: 0.16, visualDuration: 0.42, delay: idx * 0.07 }}
                  className="bg-[#fffcf9] rounded-[20px] p-6 border border-[#1d1a1c]/[0.06] shadow-[0_6px_20px_rgba(110,60,50,0.04)] space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#f7d9c6] text-[#8C431C] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-[17px] font-bold tracking-tight text-[#1d1a1c]">{item.title}</p>
                  <p className="text-[13.5px] leading-relaxed text-[#5c5156]">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Paket Rute Populer — Clean Ivory */}
        <section id="layanan" className="bg-[#faf9f6] px-[var(--side-pad)] py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.45 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
          >
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">
                {lang === 'en' ? 'POPULAR ROUTES' : 'RUTE POPULER'}
              </div>
              <h2 className="text-[clamp(28px,2.8vw,40px)] font-extrabold tracking-[-0.025em] text-[#1d1a1c] mt-1 leading-tight">
                {t.routesSection.heading}
              </h2>
              <p className="text-[14.5px] text-[#5c5156] mt-1.5 max-w-xl">
                {t.routesSection.subPrefix}<strong>{t.routesSection.subStrong1}</strong>{t.routesSection.subMid}<strong>{t.routesSection.subStrong2}</strong>.
              </p>
            </div>
            <a
              href={lang === 'en' ? '/routes' : '/id/routes'}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('routes');
              }}
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#8C431C] hover:underline shrink-0"
            >
              <span>{lang === 'en' ? 'View Medan–Lake Toba routes & rates' : 'Lihat rute & tarif Medan–Danau Toba'}</span>
              <span>&rarr;</span>
            </a>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
            {t.routesSection.items.map((r, idx) => {
              const routeSlug = ROUTE_SLUGS[idx % ROUTE_SLUGS.length];
              const routeHref = lang === 'en' ? `/${routeSlug}` : `/id/${routeSlug}`;
              return (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', bounce: 0.14, visualDuration: 0.42, delay: idx * 0.07 }}
                  onClick={() => navigateTo(routeSlug)}
                  className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-5 sm:p-6 shadow-[0_8px_24px_rgba(110,60,50,0.05)] flex flex-col justify-between gap-4 hover:shadow-[0_16px_36px_rgba(110,60,50,0.1)] transition-shadow duration-300 group cursor-pointer"
                >
                  <div>
                    <span className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#8C431C]">
                      {r.badge}
                    </span>
                    <p className="font-serif-display text-[20px] text-[#1d1a1c] mt-2 leading-snug">
                      <a
                        href={routeHref}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          navigateTo(routeSlug);
                        }}
                        className="group-hover:underline"
                      >
                        {r.title}
                      </a>
                    </p>
                    <p className="text-[13px] text-[#5c5156] mt-2 leading-relaxed">{r.desc}</p>
                  </div>
                  <div className="pt-3.5 border-t border-black/[0.07] flex items-baseline justify-between">
                    <div>
                      <span className="text-[15.5px] font-semibold text-[#1d1a1c]">{r.price}</span>
                      <span className="text-[11.5px] text-[#685d61] ml-1">{r.unit}</span>
                    </div>
                    <span className="text-[12px] font-semibold text-[#1d1a1c] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Testimoni — Soft Sunset Blush */}
        <section id="testimoni" className="bg-[#f7e7dc]/65 px-[var(--side-pad)] py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.45 }}
            className="mb-10"
          >
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">
              {lang === 'en' ? 'GUEST REVIEWS' : 'TESTIMONI'}
            </div>
            <h2 className="text-[clamp(28px,2.8vw,40px)] font-extrabold tracking-[-0.025em] text-[#1d1a1c] mt-1 leading-tight">
              {t.reviewsSection.heading}
            </h2>
            <p className="text-xs sm:text-sm text-[#5c5156] mt-2">
              {t.reviewsSection.sourceNote}
            </p>
          </motion.div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {t.reviewsSection.items.map((rev, idx) => (
              <motion.article
                key={rev.author}
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ type: 'spring', bounce: 0.14, visualDuration: 0.42, delay: idx * 0.08 }}
                className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-6 shadow-[0_8px_24px_rgba(110,60,50,0.05)] flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="text-[#f39419] text-[13px] tracking-[0.2em]">★★★★★</div>
                  <p className="text-[14.5px] leading-relaxed text-[#3e373a]">{rev.quote}</p>
                </div>
                <div className="pt-3.5 border-t border-black/[0.07]">
                  <div className="text-[14px] font-semibold text-[#1d1a1c]">{rev.author}</div>
                  <div className="text-[12px] text-[#685d61] mt-0.5">{rev.trip}</div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Latest Blog Guides & Stories on Home — Clean Ivory */}
        <section id="blog" className="bg-[#faf9f6] px-[var(--side-pad)] py-16 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.45 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
          >
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">
                {lang === 'en' ? 'TRAVEL GUIDES' : 'PANDUAN WISATA'}
              </div>
              <h2 className="text-[clamp(28px,2.8vw,40px)] font-extrabold tracking-[-0.025em] text-[#1d1a1c] mt-1 leading-tight">
                {t.blogSection.heading}
              </h2>
              <p className="text-[14.5px] text-[#5c5156] mt-1.5 max-w-xl">{t.blogSection.sub}</p>
            </div>
            <a
              href={lang === 'en' ? '/blog' : '/id/blog'}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('blog');
              }}
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#8C431C] hover:underline shrink-0"
            >
              <span>{lang === 'en' ? 'Medan & Lake Toba travel guides' : 'Panduan wisata Medan & Danau Toba'}</span>
              <span>&rarr;</span>
            </a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {BLOGS.slice(0, 4).map((post, idx) => {
              const blogHref = lang === 'en' ? `/blog/${post.slug}` : `/id/blog/${post.slug}`;
              return (
                <motion.article
                  key={post.slug}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -4 }}
                  transition={{ type: 'spring', bounce: 0.14, visualDuration: 0.42, delay: idx * 0.07 }}
                  onClick={() => openBlog(post.slug)}
                  className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] overflow-hidden shadow-[0_8px_24px_rgba(110,60,50,0.05)] hover:shadow-[0_18px_38px_rgba(110,60,50,0.11)] transition-shadow duration-300 flex flex-col sm:flex-row group cursor-pointer"
                >
                  <div className="sm:w-[42%] aspect-[16/10] sm:aspect-auto overflow-hidden bg-[#f4ece7] shrink-0">
                    <img src={post.img} alt={post.title} width={800} height={500} loading="lazy" decoding="async" fetchPriority="low" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#8C431C] mb-1.5">
                        <span>{post.category}</span>
                        <span className="text-black/25">&middot;</span>
                        <span className="text-[#685d61] font-medium normal-case tracking-normal">{post.readTime}</span>
                        <span className="text-black/25">&middot;</span>
                        <span suppressHydrationWarning className="text-[#685d61] font-medium normal-case tracking-normal">
                          {formatBlogTimeAgo(post.date, post.createdAt, lang)}
                        </span>
                      </div>
                      <p className="font-serif-display text-[19px] sm:text-[20px] leading-snug text-[#1d1a1c] mb-2 group-hover:underline">
                        {post.title}
                      </p>
                      <p className="text-[13px] leading-relaxed text-[#5c5156] line-clamp-2">{post.excerpt}</p>
                    </div>
                    <div className="pt-3 border-t border-black/[0.07] flex items-center justify-between gap-3 text-[12px] font-semibold text-[#1d1a1c]">
                      <a
                        href={blogHref}
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          openBlog(post.slug);
                        }}
                        className="capitalize hover:underline truncate"
                      >
                        {post.keyword}
                      </a>
                      <span className="text-[#8C431C] shrink-0">{post.recommendedUnitName} &rarr;</span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* FAQ (2-Column Editorial Layout) — Warm Sand */}
        <section id="faq" className="bg-[#f4ece6]/70 px-[var(--side-pad)] py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', bounce: 0.12, visualDuration: 0.45 }}
              className="lg:sticky lg:top-24 space-y-3"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">
                {lang === 'en' ? 'FAQ' : 'TANYA JAWAB'}
              </div>
              <h2 className="text-[clamp(28px,2.8vw,40px)] font-extrabold tracking-[-0.025em] text-[#1d1a1c] leading-tight">
                {t.faqSection.heading}
              </h2>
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
            </motion.div>

            <div className="grid gap-3">
              {t.faqSection.items.map((item) => (
                <details key={item.q} open={'open' in item ? item.open : false} className="group bg-[#fffcf9] open:bg-white border border-[#1d1a1c]/[0.08] rounded-[16px] shadow-[0_6px_20px_rgba(120,70,60,0.04)]">
                  <summary className="px-5 py-4 text-[14.5px] sm:text-[15px] font-semibold cursor-pointer list-none flex justify-between items-center gap-4">
                    <span>{item.q}</span>
                    <span className="text-[20px] font-normal text-[#685d61] group-open:rotate-45 transition-transform">+</span>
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
          <RoutesPageContent lang={lang} onNavigate={navigateTo} />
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

        {activePage === 'about' && (
          <AboutPageContent lang={lang} waNumber={WA_NUMBER} onNavigate={navigateTo} />
        )}

        {activePage === 'faq' && <FaqPageContent lang={lang} waNumber={WA_NUMBER} />}

        {activePage === 'contact' && (
          <ContactPageContent lang={lang} fleet={FLEET} waNumber={WA_NUMBER} />
        )}

        {activePage === 'terms' && <TermsPageContent lang={lang} waNumber={WA_NUMBER} />}

        {activePage === 'privacy' && <PrivacyPageContent lang={lang} waNumber={WA_NUMBER} />}

        {(() => {
          const activeRouteData = getRouteLanding(activePage, lang);
          return activeRouteData ? (
            <RouteLandingPage
              data={activeRouteData}
              lang={lang}
              fleet={FLEET}
              waNumber={WA_NUMBER}
              onNavigate={navigateTo}
              onOpenFleetDetail={openFleetDetail}
            />
          ) : null;
        })()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Layered Glass Footer */}
      <Footer lang={lang} onNavigate={navigateTo} />

      {/* EU / UK Cookie Notice */}
      <CookieNotice lang={lang} onPrivacyClick={() => navigateTo('privacy')} />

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
      <AnimatePresence>
        {compareModalOpen && compareIds.length === 2 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setCompareModalOpen(false)}
            className="fixed inset-0 z-[1200] bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ type: 'spring', bounce: 0.18, visualDuration: 0.32 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[22px] w-full max-w-[760px] p-4 sm:p-6 shadow-2xl"
            >
            <div className="flex justify-between items-center mb-4">
              <p className="font-serif-display text-[24px]">{t.fleetSection.compareTitle}</p>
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
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>

      {/* Runway Car Detail Showcase (clicked car's own gallery) */}
      {detailUnit && (
        <CarDetailShowcase
          lang={lang}
          unit={detailUnit}
          checkinText={checkinDate ? fmtFull(checkinDate) : (lang === 'en' ? 'Dec 22, 2026' : '22 Des 2026')}
          checkoutText={checkoutDate ? fmtFull(checkoutDate) : (lang === 'en' ? 'Dec 27, 2026' : '27 Des 2026')}
          initialDays={computedDays}
          initialDateIso={computedDateIso}
          initialPromoCode={activePromoCode}
          paxCount={adults + children}
          onClose={closeFleetDetail}
          onBookWa={(u, details) => bookViaWa(u, details)}
        />
      )}

      {/* Floating WhatsApp */}
      {!detailUnit && (
        <a
          href={`https://wa.me/${WA_NUMBER}?text=Halo%20Hiace%20Medan%2C%20saya%20ingin%20tanya%20ketersediaan%20armada%20sewa.`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp Hiace Medan"
          className="fixed right-5 bottom-5 z-[950] inline-flex items-center gap-2.5 p-3.5 sm:px-5 sm:py-3 rounded-full bg-[#1d1a1c] hover:bg-[#25a25a] text-white text-[13.5px] font-semibold shadow-2xl transition hover:-translate-y-0.5"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">{t.waFloat}</span>
        </a>
      )}
    </div>
    </MotionConfig>
  );
}
