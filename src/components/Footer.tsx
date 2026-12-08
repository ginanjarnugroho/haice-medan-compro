import { Linkedin, Twitter, Instagram } from 'lucide-react';
import { motion } from 'motion/react';
import { COPY, type Lang } from '../data/i18n';

function LogoIcon() {
  return (
    <div className="w-8 h-8 bg-[#f39419] rounded-[9px] flex items-center justify-center shadow-sm">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 20C4 20 4 14 10 10C16 6 20 4 20 4C20 4 18 8 14 14C10 20 4 20 4 20Z" fill="white" />
        <path d="M4 20L10 14" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const SOCIAL_ICONS = [
  { name: 'LinkedIn', Icon: Linkedin },
  { name: 'Twitter', Icon: Twitter },
  { name: 'Instagram', Icon: Instagram },
];

function FooterCard({ lang }: { lang: Lang }) {
  const t = COPY[lang].footer;
  const cols = [
    {
      title: t.col1,
      links: [
        { label: 'Hiace Premio Luxury', href: '#armada' },
        { label: 'Hiace Commuter', href: '#armada' },
        { label: 'Mini Bus Elf Long', href: '#armada' },
        { label: 'Big Bus SHD', href: '#armada' },
      ],
    },
    {
      title: t.col2,
      links: [
        { label: lang === 'en' ? 'Kualanamu Airport' : 'Bandara Kualanamu', href: '#layanan' },
        { label: 'Medan City Tour', href: '#layanan' },
        { label: lang === 'en' ? 'Berastagi & Lake Toba' : 'Berastagi & Toba', href: '#layanan' },
        { label: lang === 'en' ? 'VIP Luxury Cars' : 'Mobil Premium VIP', href: '#armada' },
      ],
    },
    {
      title: t.col3,
      links: [
        { label: t.about, href: '#hero' },
        { label: t.reviews, href: '#testimoni' },
        { label: t.faq, href: '#faq' },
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
              <div className="flex items-center gap-2.5">
                <LogoIcon />
                <span className="text-[24px] sm:text-[26px] font-bold tracking-tight text-[#1d1a1c]">haice medan</span>
              </div>

              <p className="text-[#5c5156] leading-relaxed text-[14.5px] sm:text-[15.5px] font-normal max-w-[330px]">
                {t.desc}
              </p>

              <div className="flex items-center gap-3">
                {SOCIAL_ICONS.map(({ name, Icon }) => (
                  <button
                    key={name}
                    type="button"
                    aria-label={name}
                    className="w-[42px] h-[42px] flex items-center justify-center rounded-xl border border-[#1d1a1c]/10 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)] hover:bg-[#fdf0e7] transition-all active:scale-95 cursor-pointer"
                  >
                    <Icon className="w-4 h-4 text-[#1d1a1c]" />
                  </button>
                ))}
              </div>
            </div>

            {/* Directory Columns */}
            {cols.map((col) => (
              <div key={col.title} className="space-y-4 sm:space-y-5">
                <h4 className="text-[13px] font-semibold uppercase tracking-wider text-[#8a7f83]">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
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
          <div className="flex gap-5 sm:gap-7 text-[#5c5156] font-medium items-center">
            <a href="#faq" className="hover:text-[#1d1a1c] transition-colors">{t.terms}</a>
            <div className="w-[1px] h-4 bg-[#1d1a1c]/20" />
            <a
              href="https://maps.google.com/?q=Medan+Sumatera+Utara"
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
        <motion.h2
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[min(24vw,320px)] font-bold tracking-normal leading-none select-none text-[#fffaf6] px-4"
          style={{ filter: 'url(#glass-effect)' }}
        >
          haice
        </motion.h2>
      </motion.div>
    </div>
  );
}

export default function Footer({ lang = 'id' }: { lang?: Lang }) {
  return (
    <footer id="kontak" className="w-full flex flex-col items-center gap-0 pt-10 pb-6">
      <FooterCard lang={lang} />
      <GlassText />
    </footer>
  );
}
