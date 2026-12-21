import { Facebook, Instagram, MapPin, MessageCircle, Youtube } from 'lucide-react';
import { motion } from 'motion/react';
import { COPY, type Lang } from '../data/i18n';
import BrandLogo from './BrandLogo';
import type { ActivePage } from './SiteNavbar';

function FooterCard({ lang, onNavigate }: { lang: Lang; onNavigate?: (page: ActivePage) => void }) {
  const t = COPY[lang].footer;
  const p = lang === 'id' ? '/id' : '';
  const cols: { title: string; links: { label: string; href: string; page?: ActivePage }[] }[] = [
    {
      title: t.col1,
      links: [
        { label: 'Hiace Premio Luxury (VIP)', href: `${p}/fleet/hiace-premio-luxury` },
        { label: 'Hiace Commuter', href: `${p}/fleet/hiace-commuter-executive` },
        { label: 'Mini Bus Elf Long', href: `${p}/fleet/isuzu-elf-long-giga` },
        { label: 'Big Bus SHD', href: `${p}/fleet/big-bus-shd-luxury` },
      ],
    },
    {
      title: t.col2,
      links: [
        { label: lang === 'en' ? 'Medan Car Rental' : 'Rental Mobil Medan', href: `${p}/medan-car-rental`, page: 'medan-car-rental' },
        { label: lang === 'en' ? 'Kualanamu Airport' : 'Bandara Kualanamu', href: `${p}/kualanamu-airport-transfer`, page: 'kualanamu-airport-transfer' },
        { label: lang === 'en' ? 'Medan – Lake Toba' : 'Medan – Danau Toba', href: `${p}/medan-to-lake-toba-hiace`, page: 'medan-to-lake-toba-hiace' },
        { label: lang === 'en' ? 'Medan – Berastagi' : 'Medan – Berastagi', href: `${p}/medan-to-berastagi-hiace`, page: 'medan-to-berastagi-hiace' },
        { label: lang === 'en' ? 'Tour Bus Medan' : 'Bus Pariwisata Medan', href: `${p}/charter-bus-medan`, page: 'charter-bus-medan' },
      ],
    },
    {
      title: t.col3,
      links: [
        { label: t.about, href: `${p}/about`, page: 'about' },
        { label: lang === 'en' ? 'Travel Guides & Blog' : 'Artikel & Panduan', href: `${p}/blog`, page: 'blog' },
        { label: t.faq, href: `${p}/faq`, page: 'faq' },
        { label: lang === 'en' ? 'Contact Us' : 'Kontak Kami', href: `${p}/contact`, page: 'contact' },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="w-full px-[var(--side-pad)]"
    >
      <div className="bg-[#f2dacb]/90 rounded-[32px] sm:rounded-[44px] border border-[#e6c7b4] shadow-[0_20px_50px_rgba(120,70,60,0.08)] overflow-hidden">
        <div className="bg-[#fffcf9] rounded-[26px] sm:rounded-[38px] m-1.5 sm:m-2 shadow-sm">
          <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-12">
            {/* Brand Info */}
            <div className="col-span-2 space-y-5 sm:space-y-7">
              <div className="flex items-center gap-3">
                <BrandLogo size={34} />
                <span className="text-[24px] sm:text-[26px] font-bold tracking-tight text-[#1d1a1c]">hiace medan</span>
              </div>

              <p className="text-[#5c5156] leading-relaxed text-[14.5px] sm:text-[15.5px] font-normal max-w-[330px]">
                {t.desc}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href="https://www.instagram.com/rentalhiacemedann/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Hiace Medan"
                  className="w-[42px] h-[42px] flex items-center justify-center rounded-xl border border-[#1d1a1c]/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-[#fdf0e7] transition-all active:scale-95"
                >
                  <Instagram className="w-4 h-4 text-[#1d1a1c]" />
                </a>
                <a
                  href="https://www.facebook.com/rentalhiacemedann/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Hiace Medan"
                  className="w-[42px] h-[42px] flex items-center justify-center rounded-xl border border-[#1d1a1c]/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-[#fdf0e7] transition-all active:scale-95"
                >
                  <Facebook className="w-4 h-4 text-[#1d1a1c]" />
                </a>
                <a
                  href="https://www.youtube.com/@RentalHiaceMedann"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Hiace Medan"
                  className="w-[42px] h-[42px] flex items-center justify-center rounded-xl border border-[#1d1a1c]/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-[#fdf0e7] transition-all active:scale-95"
                >
                  <Youtube className="w-4 h-4 text-[#1d1a1c]" />
                </a>
                <a
                  href="https://www.tiktok.com/@rentalhiacemedann"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Hiace Medan"
                  className="w-[42px] h-[42px] flex items-center justify-center rounded-xl border border-[#1d1a1c]/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-[#fdf0e7] transition-all active:scale-95"
                >
                  <svg className="w-4 h-4 text-[#1d1a1c]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3Z" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/6282277508804"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Hiace Medan"
                  className="w-[42px] h-[42px] flex items-center justify-center rounded-xl border border-[#1d1a1c]/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-[#fdf0e7] transition-all active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 text-[#1d1a1c]" />
                </a>
                <a
                  href="https://www.google.com/maps/place/Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan/@3.6174897,98.7553434,21z/data=!4m6!3m5!1s0x303137713e4a4a2f:0xedd2924a438eb322!8m2!3d3.6168322!4d98.7543979!16s%2Fg%2F11_13d4hqg?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Google Maps Hiace Medan"
                  className="w-[42px] h-[42px] flex items-center justify-center rounded-xl border border-[#1d1a1c]/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-[#fdf0e7] transition-all active:scale-95"
                >
                  <MapPin className="w-4 h-4 text-[#1d1a1c]" />
                </a>
              </div>
              <p className="mt-4 text-[12px] leading-relaxed text-[#71666b]">
                Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Kec. Percut Sei Tuan, Medan, Sumatera Utara 20371
              </p>
              <div className="mt-2.5 text-[11.5px] leading-relaxed text-[#5c5156] space-y-0.5">
                <p className="font-semibold text-[#1d1a1c]">PT. INDONESIA TOUR CONNECT</p>
                <p>NIB: 0510260076206</p>
                <p>AHU-A128322.AH.01.30.Tahun 2026</p>
              </div>
            </div>

            {/* Directory Columns */}
            {cols.map((col) => (
              <div key={col.title} className="space-y-4 sm:space-y-5">
                <p className="text-[13px] font-semibold uppercase tracking-wider text-[#685d61]">{col.title}</p>
                <ul className="space-y-3">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          if (item.page && onNavigate) {
                            e.preventDefault();
                            onNavigate(item.page);
                          }
                        }}
                        className="text-[14px] sm:text-[15px] font-medium text-[#1d1a1c] hover:text-[#f39419] transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="px-6 sm:px-10 lg:px-12 py-4 sm:py-5 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-6 text-[13.5px] sm:text-[14.5px]">
          <p className="text-[#5c5156] font-medium text-center sm:text-left">{t.rights}</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-[#5c5156] font-medium items-center">
            <a
              href={`${p}/terms`}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('terms');
                }
              }}
              className="hover:text-[#1d1a1c] transition-colors"
            >
              {lang === 'en' ? 'Terms & Conditions' : 'Syarat & Ketentuan'}
            </a>
            <div className="w-[1px] h-4 bg-[#1d1a1c]/20" />
            <a
              href={`${p}/privacy`}
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('privacy');
                }
              }}
              className="hover:text-[#1d1a1c] transition-colors"
            >
              {lang === 'en' ? 'Privacy Policy' : 'Kebijakan Privasi'}
            </a>
            <div className="w-[1px] h-4 bg-[#1d1a1c]/20" />
            <a
              href="https://www.google.com/maps/place/Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan/@3.6174897,98.7553434,21z/data=!4m6!3m5!1s0x303137713e4a4a2f:0xedd2924a438eb322!8m2!3d3.6168322!4d98.7543979!16s%2Fg%2F11_13d4hqg?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1d1a1c] transition-colors"
            >
              {t.garage}
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function GlassText() {
  return (
    <div className="relative w-full flex items-center justify-center select-none pt-2 overflow-hidden">
      <svg className="absolute w-0 h-0" aria-hidden="true" focusable="false">
        <defs>
          <filter id="glass-effect" x="-50%" y="-50%" width="200%" height="200%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#5c3a28" floodOpacity="0.16" result="outer-shadow" />
            <feComponentTransfer in="SourceAlpha" result="alpha">
              <feFuncA type="linear" slope="1" />
            </feComponentTransfer>
            <feOffset in="alpha" dx="0" dy="4" result="offset-white" />
            <feGaussianBlur in="offset-white" stdDeviation="4" result="blur-white" />
            <feComposite in="alpha" in2="blur-white" operator="out" result="inner-white-mask" />
            <feFlood floodColor="#ffffff" floodOpacity="0.35" result="white-fill" />
            <feComposite in="white-fill" in2="inner-white-mask" operator="in" result="inner-white-final" />
            <feGaussianBlur in="alpha" stdDeviation="6" result="blur-black" />
            <feComposite in="alpha" in2="blur-black" operator="out" result="inner-black-mask" />
            <feFlood floodColor="#3b261c" floodOpacity="0.14" result="black-fill" />
            <feComposite in="black-fill" in2="inner-black-mask" operator="in" result="inner-black-final" />
            <feMerge>
              <feMergeNode in="outer-shadow" />
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="inner-white-final" />
              <feMergeNode in="inner-black-final" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 34, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative"
      >
        <motion.p
          aria-hidden="true"
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[min(24vw,320px)] font-bold tracking-normal leading-none select-none text-[#fffaf6] px-4"
          style={{ filter: 'url(#glass-effect)' }}
        >
          hiace
        </motion.p>
      </motion.div>
    </div>
  );
}

export default function Footer({ lang = 'id', onNavigate }: { lang?: Lang; onNavigate?: (page: ActivePage) => void }) {
  return (
    <footer id="kontak" className="w-full flex flex-col items-center gap-0 pt-10 pb-6">
      <FooterCard lang={lang} onNavigate={onNavigate} />
      <GlassText />
    </footer>
  );
}
