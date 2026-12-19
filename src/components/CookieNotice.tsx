import { useEffect, useState } from 'react';
import type { Lang } from '../data/i18n';

const STORAGE_KEY = 'hiace_cookie_consent';

export default function CookieNotice({
  lang,
  onPrivacyClick,
}: {
  lang: Lang;
  onPrivacyClick: () => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const isEn = lang === 'en';
  const privacyHref = isEn ? '/privacy' : '/id/privacy';

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage errors in private browsing modes
    }
    setVisible(false);
  };

  return (
    <aside
      role="dialog"
      aria-live="polite"
      aria-label={isEn ? 'Cookie consent notice' : 'Pemberitahuan cookie'}
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:max-w-[420px] z-[970] rounded-2xl border border-[#e6c7b4] bg-[#fffcf9]/95 backdrop-blur-md p-4 sm:p-5 shadow-[0_18px_45px_rgba(29,26,28,0.16)] text-[#1d1a1c]"
    >
      <p className="text-xs font-bold uppercase tracking-wider text-[#8C431C]">
        {isEn ? 'Cookie & Privacy Notice' : 'Cookie & Privasi'}
      </p>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#5c5156]">
        {isEn
          ? 'We use essential browser storage to remember your language preference and improve site performance. No payment card data is stored.'
          : 'Kami menggunakan penyimpanan browser esensial untuk mengingat pilihan bahasa dan menjaga performa situs. Tidak ada data kartu pembayaran yang disimpan.'}{' '}
        <a
          href={privacyHref}
          onClick={(e) => {
            e.preventDefault();
            onPrivacyClick();
          }}
          className="font-semibold text-[#8C431C] underline hover:opacity-80"
        >
          {isEn ? 'Privacy Policy' : 'Kebijakan Privasi'}
        </a>
        .
      </p>
      <div className="mt-3.5 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="px-3.5 py-1.5 rounded-full border border-[#1d1a1c]/20 text-[12px] font-semibold text-[#5c5156] hover:bg-black/[0.04] transition-colors cursor-pointer"
        >
          {isEn ? 'Essential Only' : 'Esensial Saja'}
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="px-4 py-1.5 rounded-full bg-[#1d1a1c] text-white text-[12px] font-semibold hover:bg-[#332e31] transition-colors cursor-pointer"
        >
          {isEn ? 'Accept' : 'Setuju'}
        </button>
      </div>
    </aside>
  );
}
