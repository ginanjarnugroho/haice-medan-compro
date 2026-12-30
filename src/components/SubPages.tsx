import { useState } from 'react';
import { Clock, MapPin, MessageCircle, Phone, ShieldCheck, Mail } from 'lucide-react';
import { COPY, type Lang } from '../data/i18n';
import type { FleetItem } from '../data/fleet';
import { formatBlogTimeAgo, type BlogPost } from '../data/blogs';
import { ROUTE_SLUGS } from '../data/routeLandingPages';
import type { ActivePage } from './SiteNavbar';

export function PageHeroHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <section className="pt-28 sm:pt-32 pb-8 px-[var(--side-pad)] border-b border-black/[0.06] bg-gradient-to-b from-[#f7d9c6]/45 to-transparent">
      <div className="max-w-3xl space-y-2.5">
        <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C431C]">{eyebrow}</div>
        <h1 className="font-serif-display text-[clamp(32px,3.6vw,50px)] leading-[1.08] text-[#1d1a1c]">{title}</h1>
        <p className="text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#5c5156] max-w-2xl">{subtitle}</p>
      </div>
    </section>
  );
}

export function RoutesPageContent({
  lang,
  onNavigate,
}: {
  lang: Lang;
  onNavigate: (page: ActivePage) => void;
}) {
  const isEn = lang === 'en';
  const t = COPY[lang];

  const routeMatrix = isEn
    ? [
        ['Kualanamu Airport (KNO) → Medan CBD', '45 – 60 min (Toll)', 'Hiace Premio / Alphard', 'From Rp 750,000 (transfer)'],
        ['Medan / KNO → Berastagi Highlands', '2.5 – 3 hrs', 'Hiace Commuter / Elf Long', 'From Rp 1,350,000 / day'],
        ['Medan / KNO → Parapat (Lake Toba)', '3.5 – 4 hrs (Sinaksak Toll)', 'Hiace Premio Luxury', 'From Rp 1,850,000 / day'],
        ['Medan → Samosir Island (via Tele / Ferry)', '5 – 6 hrs', 'Hiace Premio / Commuter', 'Custom 3D2N All-In'],
      ]
    : [
        ['Bandara Kualanamu (KNO) → Pusat Kota Medan', '45 – 60 mnt (via Tol)', 'Hiace Premio / Alphard', 'Mulai Rp 750.000 (transfer)'],
        ['Medan / KNO → Dataran Tinggi Berastagi', '2,5 – 3 jam', 'Hiace Commuter / Elf Long', 'Mulai Rp 1.350.000 / hari'],
        ['Medan / KNO → Parapat (Danau Toba)', '3,5 – 4 jam (Tol Sinaksak)', 'Hiace Premio Luxury', 'Mulai Rp 1.850.000 / hari'],
        ['Medan → Pulau Samosir (via Tele / Ferry)', '5 – 6 jam', 'Hiace Premio / Commuter', 'Paket 3H2M All-In'],
      ];

  return (
    <>
      <PageHeroHeader
        eyebrow={isEn ? 'Charter Packages & Routes' : 'Paket Rute & Tarif Resmi'}
        title={t.routesSection.heading}
        subtitle={
          isEn
            ? 'Transparent daily charter rates across Medan, Kualanamu Airport (KNO), Berastagi, and Lake Toba—choose Unit + Driver or All-In Fuel & Tolls.'
            : 'Tarif transparan untuk rute Medan, Bandara Kualanamu (KNO), Berastagi, hingga Danau Toba. Bebas pilih paket Unit + Sopir atau All-In BBM & Tol.'
        }
      />

      <section className="px-[var(--side-pad)] py-10 sm:py-14 space-y-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {t.routesSection.items.map((r, idx) => {
            const routeSlug = ROUTE_SLUGS[idx % ROUTE_SLUGS.length];
            const href = isEn ? `/${routeSlug}` : `/id/${routeSlug}`;
            return (
              <a
                key={r.title}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(routeSlug);
                }}
                className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-6 shadow-[0_8px_24px_rgba(110,60,50,0.05)] flex flex-col justify-between gap-4 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(110,60,50,0.1)] transition-all group"
              >
                <div>
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.15em] text-[#8C431C]">{r.badge}</span>
                  <h2 className="font-serif-display text-[21px] text-[#1d1a1c] mt-2 leading-snug">{r.title}</h2>
                  <p className="text-[13px] text-[#5c5156] mt-2 leading-relaxed">{r.desc}</p>
                </div>
                <div className="pt-3.5 border-t border-black/[0.07] flex items-baseline justify-between">
                  <div>
                    <span className="text-[16px] font-semibold text-[#1d1a1c]">{r.price}</span>
                    <span className="text-[11.5px] text-[#685d61] ml-1">{r.unit}</span>
                  </div>
                  <span className="text-[12px] font-semibold text-[#1d1a1c] group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                </div>
              </a>
            );
          })}
        </div>

        {/* Travel Time & Route Matrix */}
        <div className="rounded-3xl border border-black/10 bg-[#fffcf9] overflow-hidden shadow-xs">
          <div className="px-6 py-5 border-b border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="font-serif-display text-2xl text-[#1d1a1c]">
                {isEn ? 'Estimated Travel Times & Recommended Fleet' : 'Estimasi Waktu Tempuh & Rekomendasi Unit'}
              </h2>
              <p className="text-xs text-[#5c5156] mt-1">
                {isEn ? 'All drivers operate 24/7 with real-time Kualanamu flight tracking.' : 'Semua rute dilayani sopir berpengalaman 24 jam dengan pantauan jadwal pesawat KNO.'}
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-black/[0.025] border-b border-black/10 text-[11px] uppercase tracking-wider text-[#5c5156]">
                <tr>
                  <th className="px-6 py-3.5">{isEn ? 'Route' : 'Rute Perjalanan'}</th>
                  <th className="px-6 py-3.5">{isEn ? 'Drive Time' : 'Waktu Tempuh'}</th>
                  <th className="px-6 py-3.5">{isEn ? 'Best Unit' : 'Rekomendasi Unit'}</th>
                  <th className="px-6 py-3.5">{isEn ? 'Starting Rate' : 'Tarif Mulai'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/8">
                {routeMatrix.map((row, i) => {
                  const rowSlugs = [
                    'kualanamu-airport-transfer',
                    'medan-to-berastagi-hiace',
                    'medan-to-lake-toba-hiace',
                    'medan-to-lake-toba-hiace',
                  ] as const;
                  const slug = rowSlugs[i] || ROUTE_SLUGS[0];
                  const rowHref = isEn ? `/${slug}` : `/id/${slug}`;
                  return (
                    <tr key={i} className="hover:bg-black/[0.015]">
                      <td className="px-6 py-4 font-semibold text-[#1d1a1c]">
                        <a
                          href={rowHref}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(slug);
                          }}
                          className="hover:text-[#8C431C] hover:underline"
                        >
                          {row[0]}
                        </a>
                      </td>
                      <td className="px-6 py-4 text-[#5c5156]">{row[1]}</td>
                      <td className="px-6 py-4 text-[#5c5156]">{row[2]}</td>
                      <td className="px-6 py-4 font-semibold text-[#8C431C]">{row[3]}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Rent-Only Tour Positioning & Sample Itineraries (Cluster 5 Hub) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-3xl border border-black/10 bg-[#fffcf9] p-6 sm:p-8 shadow-xs space-y-4">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C431C]">
              {isEn ? 'Rent Only · Transparent Charter' : 'Konsep Rent Only · Bebas Atur Sendiri'}
            </span>
            <h2 className="font-serif-display text-2xl text-[#1d1a1c] leading-snug">
              {isEn
                ? 'Why Book Transport-Only Instead of Rigid Medan Tour Packages?'
                : 'Kenapa Pilih Rent Only daripada Paket Wisata Medan Kaku?'}
            </h2>
            <p className="text-sm text-[#5c5156] leading-relaxed">
              {isEn
                ? 'We specialize strictly in private vehicles, experienced drivers, and optional fuel & highway tolls (Rent Only)—never bundling mandatory hotel markups, fixed restaurant menus, or entrance ticket commissions. You design your own Medan tour or Lake Toba trip while we handle safe, punctual highway logistics.'
                : 'Hiace Medan fokus 100% pada layanan sewa kendaraan, sopir lokal berpengalaman, serta opsi All-In BBM & tol (Rent Only). Kami tidak menjual paket hotel, tiket masuk, atau katering—sehingga Anda bebas memilih hotel di Medan, vila Berastagi, resort Danau Toba, dan kuliner halal favorit tanpa markup agen.'}
            </p>
            <ul className="space-y-2.5 text-sm text-[#1d1a1c] pt-1">
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#8C431C]">•</span>
                <span>
                  {isEn
                    ? 'Flexible stops for Medan culinary spots, heritage landmarks, and coffee breaks.'
                    : 'Bebas berhenti di spot kuliner khas Medan, tempat makan keluarga, dan pusat oleh-oleh.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#8C431C]">•</span>
                <span>
                  {isEn
                    ? 'Direct hotel-to-hotel pickup across Medan CBD, Berastagi, Parapat, and Samosir Island.'
                    : 'Antar-jemput langsung dari Bandara KNO, hotel di Medan, penginapan Berastagi, hingga Pulau Samosir.'}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-[#8C431C]">•</span>
                <span>
                  {isEn
                    ? 'Upfront Unit + Driver or All-In Fuel & Tolls pricing with zero hidden shopping detours.'
                    : 'Tarif jelas Unit + Sopir atau All-In BBM & Tol tanpa kewajiban mampir toko oleh-oleh tertentu.'}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 rounded-3xl border border-black/10 bg-[#fffcf9] p-6 sm:p-8 shadow-xs space-y-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C431C]">
                {isEn ? 'Popular Self-Planned Itineraries' : 'Inspirasi Itinerary Trip Medan & Toba'}
              </span>
              <h2 className="font-serif-display text-2xl text-[#1d1a1c] mt-1">
                {isEn
                  ? 'Sample Medan Tour & Lake Toba Trip Routes (Vehicle + Driver)'
                  : 'Contoh Rute Paket Tour Medan & Paket Toba 3H2M / 4H3M (Khusus Transport)'}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(isEn
                ? [
                    {
                      tag: '1 Day · Medan Tour',
                      title: 'Medan Heritage & Culinary Loop',
                      desc: 'KNO Pickup → Maimun Palace → Grand Mosque → Tjong A Fie Mansion → Durian & Halal Kuliner.',
                      slug: 'medan-car-rental' as const,
                    },
                    {
                      tag: '2D1N · Highland Trip',
                      title: 'Berastagi & Sibolangit Escape',
                      desc: 'Medan → Lumbini Park → Gundaling Hill → Berastagi Fruit Market → Pariban Hot Springs.',
                      slug: 'medan-to-berastagi-hiace' as const,
                    },
                    {
                      tag: '3D2N · Lake Toba Express',
                      title: 'Parapat & Tomok Samosir Route',
                      desc: 'KNO → Sinaksak Toll → Parapat Ferry → Tomok & Ambarita → Simarjarunjung → Medan.',
                      slug: 'medan-to-lake-toba-hiace' as const,
                    },
                    {
                      tag: '4D3N · Complete Toba Trip',
                      title: 'Medan – Berastagi – Samosir – KNO',
                      desc: 'Medan → Berastagi → Sipiso-piso → Tele Tower & Bukit Sibea-bea → Samosir → Kualanamu.',
                      slug: 'medan-to-lake-toba-hiace' as const,
                    },
                  ]
                : [
                    {
                      tag: '1 Hari · Medan Tour',
                      title: 'Rute Kota & Kuliner Khas Medan',
                      desc: 'Jemput KNO → Istana Maimun → Masjid Raya → Tjong A Fie → Kuliner Malam & Oleh-oleh.',
                      slug: 'medan-car-rental' as const,
                    },
                    {
                      tag: '2H1M · Trip Berastagi',
                      title: 'Wisata Sejuk Karo & Pemandian Pariban',
                      desc: 'Medan → Taman Alam Lumbini → Bukit Gundaling → Pasar Buah Berastagi → Area Pariban.',
                      slug: 'medan-to-berastagi-hiace' as const,
                    },
                    {
                      tag: '3H2M · Paket Toba Populer',
                      title: 'Rute Tol Sinaksak – Parapat – Samosir',
                      desc: 'KNO → Tol Tebing Tinggi–Sinaksak → Parapat → Tomok & Ambarita → Simarjarunjung → Medan.',
                      slug: 'medan-to-lake-toba-hiace' as const,
                    },
                    {
                      tag: '4H3M · Trip ke Medan Lengkap',
                      title: 'Medan – Berastagi – Danau Toba – KNO',
                      desc: 'Medan → Berastagi → Air Terjun Sipiso-piso → Bukit Sibea-bea → Pulau Samosir → Kualanamu.',
                      slug: 'medan-to-lake-toba-hiace' as const,
                    },
                  ]
              ).map((it) => (
                <a
                  key={it.title}
                  href={isEn ? `/${it.slug}` : `/id/${it.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(it.slug);
                  }}
                  className="rounded-2xl border border-black/10 bg-[#faf7f4] p-4 hover:border-[#8C431C]/40 transition-colors flex flex-col justify-between gap-2"
                >
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#8C431C]">{it.tag}</span>
                    <h3 className="font-semibold text-[15px] text-[#1d1a1c] mt-1">{it.title}</h3>
                    <p className="text-xs text-[#5c5156] mt-1.5 leading-relaxed">{it.desc}</p>
                  </div>
                  <span className="text-[11.5px] font-semibold text-[#8C431C] pt-1">
                    {isEn ? 'Check fleet & route rates →' : 'Cek tarif & armada rute ini →'}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function BlogHubPageContent({
  lang,
  blogs,
  blogFilter,
  setBlogFilter,
  blogPage,
  setBlogPage,
  onOpenBlog,
}: {
  lang: Lang;
  blogs: BlogPost[];
  blogFilter: 'all' | 'guides' | 'stories';
  setBlogFilter: (f: 'all' | 'guides' | 'stories') => void;
  blogPage: number;
  setBlogPage: (p: number) => void;
  onOpenBlog: (slug: string) => void;
}) {
  const isEn = lang === 'en';
  const t = COPY[lang];

  const filtered = blogs.filter((b) => {
    if (blogFilter === 'stories') return b.category === 'Storytelling';
    if (blogFilter === 'guides') return b.category !== 'Storytelling';
    return true;
  });
  const perPage = 6;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(blogPage, totalPages);
  const paged = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  return (
    <>
      <PageHeroHeader
        eyebrow={isEn ? 'North Sumatra Travel Journal' : 'Jurnal & Panduan Wisata Sumut'}
        title={t.blogSection.heading}
        subtitle={t.blogSection.sub}
      />

      <section className="px-[var(--side-pad)] py-10 sm:py-14">
        <div className="flex gap-2 overflow-x-auto pb-2">
          {([
            { id: 'all', label: isEn ? `All (${blogs.length})` : `Semua (${blogs.length})` },
            { id: 'guides', label: isEn ? 'Travel Guides' : 'Panduan Rute' },
            { id: 'stories', label: isEn ? 'Stories' : 'Storytelling' },
          ] as const).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setBlogFilter(tab.id);
                setBlogPage(1);
              }}
              className={`shrink-0 px-4 py-2 rounded-full text-[12.5px] font-semibold border transition cursor-pointer ${
                blogFilter === tab.id ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white text-[#5c5156] border-black/15'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mt-6">
          {paged.map((post) => {
            const href = isEn ? `/blog/${post.slug}` : `/id/blog/${post.slug}`;
            return (
              <a
                key={post.slug}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenBlog(post.slug);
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
                      <span className="text-[#685d61] font-medium normal-case tracking-normal">{post.readTime}</span>
                      <span className="text-black/25">&middot;</span>
                      <span suppressHydrationWarning className="text-[#685d61] font-medium normal-case tracking-normal">
                        {formatBlogTimeAgo(post.date, post.createdAt, lang)}
                      </span>
                    </div>
                    <h2 className="font-serif-display text-[19px] sm:text-[20px] leading-snug text-[#1d1a1c] mb-2 group-hover:underline">
                      {post.title}
                    </h2>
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

        {totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => { setBlogPage(Math.max(1, safePage - 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-4 h-9 rounded-full border border-black/15 bg-white text-[12.5px] font-semibold disabled:opacity-40 cursor-pointer"
            >
              {isEn ? 'Prev' : 'Sebelumnya'}
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => { setBlogPage(n); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className={`w-9 h-9 rounded-full text-[12.5px] font-semibold border cursor-pointer ${
                  safePage === n ? 'bg-[#1d1a1c] text-white border-[#1d1a1c]' : 'bg-white border-black/15'
                }`}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => { setBlogPage(Math.min(totalPages, safePage + 1)); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="px-4 h-9 rounded-full border border-black/15 bg-white text-[12.5px] font-semibold disabled:opacity-40 cursor-pointer"
            >
              {isEn ? 'Next' : 'Berikutnya'}
            </button>
          </div>
        )}
      </section>
    </>
  );
}

export function AboutPageContent({
  lang,
  waNumber,
  onNavigate,
}: {
  lang: Lang;
  waNumber: string;
  onNavigate: (page: ActivePage) => void;
}) {
  const isEn = lang === 'en';
  const p = isEn ? '' : '/id';
  return (
    <>
      <PageHeroHeader
        eyebrow={isEn ? 'PT. INDONESIA TOUR CONNECT · Est. 2022' : 'PT. INDONESIA TOUR CONNECT · Berdiri 2022'}
        title={isEn ? 'About Hiace Medan' : 'Tentang Hiace Medan'}
        subtitle={
          isEn
            ? 'Licensed Medan chauffeur-driven transport specialist operating Toyota Hiace Premio Luxury, Commuter, executive SUVs, and charter buses across North Sumatra.'
            : 'Penyedia jasa sewa Toyota Hiace Premio Luxury, Commuter, rental mobil dengan sopir, dan bus pariwisata resmi berizin di Medan & Sumatera Utara.'
        }
      />

      <section className="px-[var(--side-pad)] py-10 sm:py-14 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-black/10 bg-[#fffcf9] p-6 sm:p-8 space-y-4">
            <h2 className="font-serif-display text-2xl sm:text-3xl text-[#1d1a1c]">
              {isEn ? 'Built for Safe & Comfortable Sumatra Trips' : 'Transportasi Resmi, Aman & Terjadwal'}
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#5c5156]">
              {isEn
                ? 'Hiace Medan operates under PT. INDONESIA TOUR CONNECT (operating since June 4, 2022), serving international travelers, corporate delegations, family holidays, and VIP events across Medan, Kualanamu International Airport (KNO), Berastagi, Lake Toba, Parapat, and Samosir Island.'
                : 'Hiace Medan beroperasi di bawah naungan resmi PT. INDONESIA TOUR CONNECT (berdiri sejak 4 Juni 2022), melayani perjalanan wisata domestik maupun mancanegara, perjalanan dinas korporat, wisata rohani, hingga rombongan keluarga di Medan, Bandara Kualanamu (KNO), Berastagi, Danau Toba, dan Pulau Samosir.'}
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#5c5156]">
              {isEn
                ? 'Every charter includes a vetted local chauffeur familiar with highland terrain, transparent All-In or Unit + Driver pricing, and 24/7 dispatch monitoring for airport arrivals.'
                : 'Setiap unit dikemudikan sopir lokal berpengalaman di rute pegunungan dan lintas Danau Toba, dengan pilihan paket transparan Unit + Sopir atau All-In serta pemantauan jadwal penerbangan 24 jam.'}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={`${p}/contact`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="px-5 py-2.5 rounded-full bg-[#1d1a1c] text-white text-sm font-semibold hover:bg-[#332e31] transition-colors"
              >
                {isEn ? 'Visit Contact & Map' : 'Lihat Kontak & Peta Garasi'}
              </a>
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-[#1d1a1c]/20 text-sm font-semibold text-[#1d1a1c] hover:bg-[#fdf0e7] transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#8C431C]" />
                WhatsApp 24/7
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-[#fffcf9] p-6 sm:p-8 space-y-5">
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="w-5 h-5 text-[#8C431C] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-[#1d1a1c]">
                  {isEn ? 'Official Legal Entity' : 'Legalitas Resmi Perusahaan'}
                </h3>
                <p className="text-sm font-semibold text-[#1d1a1c] mt-1">PT. INDONESIA TOUR CONNECT</p>
                <p className="text-xs sm:text-sm text-[#5c5156] mt-0.5">NOMOR INDUK BERUSAHA (NIB): 0510260076206</p>
                <p className="text-xs sm:text-sm text-[#5c5156]">SK Kemenkumham: AHU-A128322.AH.01.30.Tahun 2026</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-3 border-t border-black/[0.06]">
              <MapPin className="w-5 h-5 text-[#8C431C] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-[#1d1a1c]">
                  {isEn ? 'Medan Garage & Dispatch Office' : 'Alamat Garasi & Kantor Operasional'}
                </h3>
                <p className="text-xs sm:text-sm text-[#5c5156] mt-1">
                  Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Kec. Percut Sei Tuan, Medan, Sumatera Utara 20371
                </p>
                <a
                  href="https://www.google.com/maps/place/Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan/@3.6174897,98.7553434,21z/data=!4m6!3m5!1s0x303137713e4a4a2f:0xedd2924a438eb322!8m2!3d3.6168322!4d98.7543979!16s%2Fg%2F11_13d4hqg?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C431C] hover:underline mt-1.5"
                >
                  {isEn ? 'Open in Google Maps →' : 'Buka di Google Maps →'}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-3 border-t border-black/[0.06]">
              <Clock className="w-5 h-5 text-[#8C431C] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-[#1d1a1c]">
                  {isEn ? '24/7 Dispatch & Reservation' : 'Layanan & Reservasi 24 Jam'}
                </h3>
                <p className="text-xs sm:text-sm text-[#5c5156] mt-1">
                  WhatsApp: +62 822-7750-8804 · Email: reservasi@hiacemedan.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function FaqPageContent({ lang, waNumber }: { lang: Lang; waNumber: string }) {
  const isEn = lang === 'en';
  const t = COPY[lang];
  const extendedFaqs = isEn
    ? [
        { q: 'What are the starting daily rental rates in Medan?', a: 'Rates start from Rp 950,000/day for Toyota Innova Zenix Hybrid, Rp 1,250,000/day for Fortuner GR Sport, Rp 1,350,000/day for Hiace Commuter, Rp 1,850,000/day for Hiace Premio Luxury, and Rp 3,800,000/day for Big Bus SHD.' },
        { q: 'What happens if my flight to Kualanamu Airport (KNO) is delayed?', a: 'Our dispatch tracks your flight number 24/7. Your chauffeur waits at KNO Arrival Hall at no extra waiting charge regardless of flight delays.' },
        { q: 'What is your cancellation and schedule change policy?', a: 'You can reschedule your trip date free of charge up to 48 hours before pickup (subject to fleet availability). Cancellations made 72+ hours ahead receive a full deposit credit for future dates.' },
        { q: 'Do your vehicles cover multi-day Lake Toba and Samosir Island tours?', a: 'Yes. All Hiace, Innova, Fortuner, and Elf units can cross onto Samosir Island via the Ajibata–Ambarita ferry or drive smoothly over the Tele–Pangururan bridge.' },
        { q: 'Can we book luxury cars for weddings and VIP protocol in Medan?', a: 'Yes. We provide Toyota Alphard Transformer and Mercedes-Benz S-Class with uniformed chauffeurs for weddings, hotel VIP transfers, and corporate delegations.' },
        { q: 'Do you issue official company invoices for corporate or government trips?', a: 'Yes. We provide formal quotations, official PDF invoices, and flexible multi-unit scheduling for corporate gatherings and official delegations.' },
        { q: 'What payment methods are accepted?', a: 'A 30% booking deposit via Indonesian bank transfer (BCA/Mandiri) locks your schedule, with the remaining balance settled on departure day via bank transfer or cash.' },
        { q: 'How much luggage fits in a Hiace Premio vs Isuzu Elf Long?', a: 'Hiace Premio Luxury (9 seats) comfortably holds 9–10 medium suitcases, while Isuzu Elf Long Giga (19 seats) fits up to 16–18 bags in its rear luggage bay.' },
        { q: 'Can we request baby seats or child booster seats?', a: 'Yes, baby car seats are available on request—simply note it in your WhatsApp message or booking configurator before departure.' },
        { q: 'Are English- or Malay-speaking drivers available for international guests?', a: 'Yes, we assign English-speaking drivers for European/international travelers and Malay-fluent drivers for Malaysian and Singaporean families.' },
      ]
    : [
        { q: 'Berapa tarif mulai sewa mobil & Hiace di Medan?', a: 'Tarif mulai Rp 950.000/hari untuk Toyota Innova Zenix Hybrid, Rp 1.250.000/hari untuk Fortuner GR Sport, Rp 1.350.000/hari untuk Hiace Commuter, Rp 1.850.000/hari untuk Hiace Premio Luxury, hingga Rp 3.800.000/hari untuk Big Bus SHD.' },
        { q: 'Bagaimana jika pesawat ke Bandara Kualanamu (KNO) mengalami delay?', a: 'Tim kami memantau nomor penerbangan Anda 24/7. Sopir tetap menunggu di pintu kedatangan KNO tanpa biaya tunggu tambahan.' },
        { q: 'Bagaimana kebijakan pembatalan atau perubahan jadwal (reschedule)?', a: 'Perubahan tanggal sewa gratis hingga 48 jam sebelum penjemputan (menyesuaikan ketersediaan armada). Pembatalan 72+ jam sebelumnya mendapatkan kredit deposit penuh untuk jadwal berikutnya.' },
        { q: 'Apakah armada bisa dipakai menginap luar kota hingga Pulau Samosir?', a: 'Bisa. Unit Hiace, Innova, Fortuner, dan Elf kami siap menyeberang lewat ferry Ajibata–Ambarita maupun melintas via jalur jembatan Tele–Pangururan.' },
        { q: 'Apakah tersedia paket wedding car & tamu VIP di Kota Medan?', a: 'Tersedia Toyota Alphard Transformer dan Mercedes-Benz S-Class lengkap dengan sopir berseragam rapi untuk acara pernikahan, pengawalan tamu VIP, dan direksi.' },
        { q: 'Apakah bisa menerbitkan invoice resmi untuk perjalanan dinas/perusahaan?', a: 'Ya, kami menyediakan surat penawaran resmi, invoice perusahaan, dan dukungan multi-unit untuk corporate gathering maupun instansi.' },
        { q: 'Metode pembayaran apa saja yang diterima?', a: 'DP 30% melalui transfer bank (BCA/Mandiri) untuk mengunci jadwal unit, dan pelunasan dilakukan pada hari keberangkatan via transfer atau tunai.' },
        { q: 'Berapa kapasitas bagasi Hiace Premio dibanding Isuzu Elf Long?', a: 'Hiace Premio Luxury (9 kursi) muat sekitar 9–10 koper ukuran sedang, sedangkan Isuzu Elf Long Giga (19 kursi) menampung hingga 16–18 tas di bagasi belakang.' },
        { q: 'Apakah bisa request baby seat / kursi anak?', a: 'Bisa, cukup cantumkan permintaan baby car seat di kolom catatan booking atau pesan WhatsApp sebelum hari keberangkatan.' },
        { q: 'Apakah tersedia sopir berbahasa Inggris atau Melayu untuk tamu mancanegara?', a: 'Ya, kami menyiapkan sopir berbahasa Inggris untuk tamu Eropa/internasional dan sopir fasih Melayu untuk wisatawan Malaysia dan Singapura.' },
      ];

  return (
    <>
      <PageHeroHeader
        eyebrow={isEn ? 'Quick Answers & Policy' : 'Informasi & Kebijakan Sewa'}
        title={t.faqSection.heading}
        subtitle={
          isEn
            ? 'Everything you need to know about driver-included rates, 30% booking deposit, overtime rules, and 24/7 Kualanamu Airport pickup.'
            : 'Jawaban lengkap seputar tarif termasuk sopir, sistem DP 30%, aturan overtime, hingga penjemputan 24 jam di Bandara Kualanamu.'
        }
      />

      <section className="px-[var(--side-pad)] py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)] gap-8 items-start">
          <div className="rounded-3xl border border-[#e6c7b4] bg-[#FFF5EE] p-6 space-y-4">
            <ShieldCheck className="w-7 h-7 text-[#8C431C]" />
            <h2 className="font-serif-display text-2xl text-[#1d1a1c]">
              {isEn ? 'Still have a question?' : 'Ada pertanyaan khusus?'}
            </h2>
            <p className="text-sm text-[#5c5156] leading-relaxed">
              {isEn
                ? 'Our Medan dispatch team answers within 5 minutes on WhatsApp 24/7.'
                : 'Tim operasional Medan kami siap menjawab via WhatsApp 24 jam penuh.'}
            </p>
            <a
              href={`https://wa.me/${waNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1d1a1c] hover:bg-[#25a25a] text-white px-5 py-2.5 text-xs font-semibold transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>+62 822-7750-8804</span>
            </a>
          </div>

          <div className="grid gap-3">
            {extendedFaqs.map((item) => (
              <details key={item.q} open className="group bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[16px] shadow-[0_6px_20px_rgba(120,70,60,0.04)]">
                <summary className="px-5 py-4 text-[15px] font-semibold cursor-pointer list-none flex justify-between items-center gap-4">
                  <span>{item.q}</span>
                  <span className="text-[20px] font-normal text-[#685d61] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="px-5 pb-4 text-[14px] leading-relaxed text-[#5c5156]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPageContent({
  lang,
  fleet,
  waNumber,
}: {
  lang: Lang;
  fleet: FleetItem[];
  waNumber: string;
}) {
  const isEn = lang === 'en';
  const [name, setName] = useState('');
  const [route, setRoute] = useState('Kualanamu Airport → Lake Toba');
  const [unitName, setUnitName] = useState(fleet[0]?.name || 'Hiace Premio Luxury');
  const [date, setDate] = useState('2026-12-22');
  const [notes, setNotes] = useState('');

  const sendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = isEn
      ? `Hello Hiace Medan, my name is *${name || 'Guest'}*. I want to inquire about *${unitName}* for *${route}* on *${date}*.${notes ? `\nNotes: ${notes}` : ''}`
      : `Halo Hiace Medan, saya *${name || 'Tamu'}*. Ingin tanya ketersediaan *${unitName}* untuk rute *${route}* tanggal *${date}*.${notes ? `\nCatatan: ${notes}` : ''}`;
    window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  return (
    <>
      <PageHeroHeader
        eyebrow={isEn ? '24/7 Medan Dispatch & Garage' : 'Kontak & Garasi Medan 24 Jam'}
        title={isEn ? 'Contact Hiace Medan' : 'Hubungi Hiace Medan'}
        subtitle={
          isEn
            ? 'Direct reservations, custom corporate quotes, and 24-hour Kualanamu Airport (KNO) dispatch support.'
            : 'Reservasi langsung, penawaran korporat, dan dukungan penjemputan Bandara Kualanamu (KNO) 24 jam.'
        }
      />

      <section className="px-[var(--side-pad)] py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_440px] gap-8 items-start">
          <div className="space-y-4">
            <div className="rounded-3xl border border-black/10 bg-[#fffcf9] p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#8C431C] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold">{isEn ? 'Medan Garage & Office' : 'Alamat Garasi & Kantor'}</h2>
                  <p className="text-sm text-[#5c5156] mt-0.5">Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Kec. Percut Sei Tuan, Medan, Sumatera Utara 20371</p>
                  <a
                    href="https://www.google.com/maps/place/Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan/@3.6174897,98.7553434,21z/data=!4m6!3m5!1s0x303137713e4a4a2f:0xedd2924a438eb322!8m2!3d3.6168322!4d98.7543979!16s%2Fg%2F11_13d4hqg?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C431C] hover:underline mt-1.5"
                  >
                    {isEn ? 'Open in Google Maps →' : 'Buka di Google Maps →'}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#8C431C] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold">WhatsApp & Hotline 24/7</h2>
                  <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#8C431C] hover:underline">
                    +62 822-7750-8804
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#8C431C] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold">Email</h2>
                  <a href="mailto:reservasi@hiacemedan.com" className="text-sm text-[#5c5156] hover:underline">
                    reservasi@hiacemedan.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#8C431C] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold">{isEn ? 'Operating Hours' : 'Jam Operasional'}</h2>
                  <p className="text-sm text-[#5c5156] mt-0.5">{isEn ? 'Open 24 Hours / 7 Days (including airport red-eye arrivals)' : 'Buka 24 Jam / 7 Hari (termasuk penjemputan dini hari KNO)'}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5 pt-2 border-t border-black/[0.06]">
                <ShieldCheck className="w-5 h-5 text-[#8C431C] shrink-0 mt-0.5" />
                <div>
                  <h2 className="text-sm font-bold">{isEn ? 'Licensed Legal Entity' : 'Legalitas Resmi Perusahaan'}</h2>
                  <p className="text-sm font-semibold text-[#1d1a1c] mt-0.5">PT. INDONESIA TOUR CONNECT</p>
                  <p className="text-xs text-[#5c5156] mt-0.5">
                    NIB: 0510260076206 · AHU-A128322.AH.01.30.Tahun 2026
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-black/10 bg-[#fffcf9] overflow-hidden">
              <div className="px-5 py-3.5 border-b border-black/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1d1a1c]">
                  <MapPin className="w-4 h-4 text-[#8C431C]" />
                  <span>{isEn ? 'Garage Location Map' : 'Peta Lokasi Garasi'}</span>
                </div>
                <a
                  href="https://www.google.com/maps/place/Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan/@3.6174897,98.7553434,21z/data=!4m6!3m5!1s0x303137713e4a4a2f:0xedd2924a438eb322!8m2!3d3.6168322!4d98.7543979!16s%2Fg%2F11_13d4hqg?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#8C431C] hover:underline shrink-0"
                >
                  {isEn ? 'Directions →' : 'Petunjuk Arah →'}
                </a>
              </div>
              <iframe
                title="Google Maps - Indonesia Tour Connect | Rent Hiace Medan"
                src="https://maps.google.com/maps?q=3.6168322,98.7543979+(Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan)&z=16&output=embed"
                className="w-full h-[260px] sm:h-[300px] border-0 block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>

          <form onSubmit={sendWhatsApp} className="rounded-3xl border border-[#e6c7b4] bg-white p-6 space-y-4 shadow-xs">
            <h2 className="font-serif-display text-2xl">{isEn ? 'Instant WhatsApp Quote' : 'Kirim Permintaan via WhatsApp'}</h2>
            <div>
              <label className="text-[11px] font-bold uppercase text-[#5c5156]">{isEn ? 'Your Name' : 'Nama Anda'}</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Budi Santoso" className="mt-1 w-full h-10 px-3 rounded-xl border border-black/15 text-sm" />
            </div>
            <div>
              <label className="text-[11px] font-bold uppercase text-[#5c5156]">{isEn ? 'Preferred Vehicle' : 'Pilihan Armada'}</label>
              <select value={unitName} onChange={(e) => setUnitName(e.target.value)} className="mt-1 w-full h-10 px-3 rounded-xl border border-black/15 text-sm bg-white">
                {fleet.map((u) => <option key={u.id} value={u.name}>{u.name} ({u.seats})</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">{isEn ? 'Route' : 'Tujuan'}</label>
                <input value={route} onChange={(e) => setRoute(e.target.value)} className="mt-1 w-full h-10 px-3 rounded-xl border border-black/15 text-xs" />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase text-[#5c5156]">{isEn ? 'Date' : 'Tanggal'}</label>
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="mt-1 w-full h-10 px-3 rounded-xl border border-black/15 text-xs" />
              </div>
            </div>
            <div>
              <label className="text-[11px] font-bold uppercase text-[#5c5156]">{isEn ? 'Notes (Optional)' : 'Catatan (Opsional)'}</label>
              <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className="mt-1 w-full p-3 rounded-xl border border-black/15 text-xs" />
            </div>
            <button type="submit" className="w-full h-11 rounded-full bg-[#1d1a1c] hover:bg-[#25a25a] text-white text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer">
              <MessageCircle className="w-4 h-4" />
              <span>{isEn ? 'Send to WhatsApp' : 'Kirim ke WhatsApp'}</span>
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export function TermsPageContent({ lang, waNumber }: { lang: Lang; waNumber: string }) {
  const isEn = lang === 'en';
  const clauses = isEn
    ? [
        {
          title: '1. Chauffeur-Driven Service & Operating Hours',
          body: 'All Hiace Medan vehicles (Toyota Hiace Premio, Commuter, Isuzu Elf Long, Medium/Big Bus, and VIP Luxury Cars) are rented exclusively with a licensed company driver (no self-drive / lepas kunci). Standard daily charter covers 12 operational hours per calendar day depending on the agreed route.',
        },
        {
          title: '2. Unit + Driver vs. All-In Package',
          body: 'The standard Unit + Driver rate covers the vehicle and professional chauffeur. Fuel (BBM), highway tolls, parking fees, ferry tickets (if crossing to Samosir), and driver meals/lodging on overnight out-of-town trips are covered by the renter unless an All-In package is explicitly confirmed in your WhatsApp invoice.',
        },
        {
          title: '3. Reservation, Deposit & Kualanamu (KNO) Flight Delays',
          body: 'Bookings are confirmed upon receipt of a 30% booking deposit via official Hiace Medan bank transfer, with the balance settled upon pickup or trip completion. For Kualanamu International Airport (KNO) pickups, our dispatch tracks your flight number 24/7 and holds your vehicle free of charge if your flight is delayed.',
        },
        {
          title: '4. Rescheduling, Cancellation & Overtime',
          body: 'Schedule changes requested at least 48 hours prior to pickup are accommodated free of charge subject to fleet availability. Overtime beyond daily operational hours is billed transparently at 10% of the daily unit rate per hour. Cancellations within 24 hours of departure forfeit the booking deposit.',
        },
        {
          title: '5. Passenger Safety & Conduct',
          body: 'Passenger count must not exceed each vehicle’s legal seat capacity. Smoking, illegal substances, and hazardous materials are strictly prohibited inside all cabins. Our drivers reserve the right to decline unsafe off-road routes that risk passenger safety.',
        },
      ]
    : [
        {
          title: '1. Sistem Layanan Dengan Sopir & Jam Operasional',
          body: 'Seluruh armada Hiace Medan (Toyota Hiace Premio, Commuter, Isuzu Elf Long, Medium/Big Bus, dan Mobil Mewah VIP) disewakan eksklusif dengan sopir resmi perusahaan (tidak melayani lepas kunci). Durasi sewa harian standar berlaku 12 jam operasional per hari kalender sesuai rute yang disepakati.',
        },
        {
          title: '2. Paket Unit + Sopir vs. Paket All-In',
          body: 'Tarif standar Unit + Sopir sudah mencakup kendaraan dan pengemudi berpengalaman. Biaya BBM, tol, parkir, penyeberangan ferry (untuk rute Pulau Samosir), serta makan/inap sopir untuk perjalanan menginap luar kota ditanggung penyewa kecuali Anda memilih paket All-In pada invoice WhatsApp.',
        },
        {
          title: '3. Reservasi, DP & Jaminan Delay Bandara Kualanamu (KNO)',
          body: 'Pemesanan dianggap sah setelah pembayaran uang muka (DP) sebesar 30% melalui rekening resmi Hiace Medan, dan pelunasan dilakukan saat penjemputan atau akhir perjalanan. Untuk penjemputan Bandara Kualanamu (KNO), tim kami memantau jadwal penerbangan Anda 24 jam tanpa biaya tunggu tambahan jika pesawat mengalami delay.',
        },
        {
          title: '4. Perubahan Jadwal, Pembatalan & Overtime',
          body: 'Perubahan jadwal (reschedule) minimal 48 jam sebelum keberangkatan tidak dikenakan biaya selama unit tersedia. Kelebihan jam pemakaian (overtime) dikenakan tarif transparan 10% dari harga sewa harian per jam. Pembatalan kurang dari 24 jam sebelum penjemputan menyebabkan DP hangus.',
        },
        {
          title: '5. Keselamatan & Kenyamanan Kabin',
          body: 'Jumlah penumpang wajib menyesuaikan kapasitas kursi resmi setiap kendaraan. Dilarang merokok, membawa barang terlarang, atau bahan berbahaya di dalam kabin. Pengemudi berhak menolak rute ekstrem yang membahayakan keselamatan penumpang.',
        },
      ];

  return (
    <>
      <PageHeroHeader
        eyebrow={isEn ? 'Legal & Rental Policy' : 'Ketentuan Layanan'}
        title={isEn ? 'Terms & Conditions' : 'Syarat & Ketentuan Sewa'}
        subtitle={
          isEn
            ? 'Clear, transparent rental terms for Hiace Medan chauffeur-driven charters across Medan, Kualanamu Airport (KNO), Berastagi, and Lake Toba.'
            : 'Ketentuan sewa yang jelas dan transparan untuk seluruh layanan charter Hiace Medan di Medan, Bandara Kualanamu (KNO), Berastagi, dan Danau Toba.'
        }
      />
      <section className="px-[var(--side-pad)] py-10 sm:py-14 max-w-4xl">
        <div className="space-y-5">
          {clauses.map((c) => (
            <article key={c.title} className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-6 shadow-sm">
              <h2 className="font-serif-display text-[20px] text-[#1d1a1c] mb-2">{c.title}</h2>
              <p className="text-[14px] leading-relaxed text-[#5c5156]">{c.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 p-6 rounded-[20px] bg-[#f7d9c6]/45 border border-[#e6c7b4] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-[13.5px] text-[#1d1a1c]">
            <strong>{isEn ? 'Questions about corporate contracts or custom terms?' : 'Ada pertanyaan soal kontrak korporat atau ketentuan khusus?'}</strong>
            <div className="text-[#5c5156] mt-0.5">{isEn ? 'Last updated: December 2026 · Hiace Medan Dispatch' : 'Pembaruan terakhir: Desember 2026 · Admin Hiace Medan'}</div>
          </div>
          <a
            href={`https://wa.me/${waNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1a1c] hover:bg-[#25a25a] text-white px-5 py-2.5 text-[12.5px] font-semibold transition shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>+62 822-7750-8804</span>
          </a>
        </div>
      </section>
    </>
  );
}

export function PrivacyPageContent({ lang, waNumber }: { lang: Lang; waNumber: string }) {
  const isEn = lang === 'en';
  const sections = isEn
    ? [
        {
          title: '1. Information We Collect',
          body: 'When you submit a booking request or contact us via WhatsApp (+62 822-7750-8804) or email (reservasi@hiacemedan.com), we collect only the details needed to coordinate your trip: your name, phone number, pickup location/hotel, flight number (for KNO pickups), travel dates, and passenger count.',
        },
        {
          title: '2. How We Use Your Data',
          body: 'Your trip information is used strictly to confirm vehicle availability, assign your chauffeur, monitor airport arrival times, and issue official invoices. We never sell, rent, or trade customer contact details to third-party marketers.',
        },
        {
          title: '3. Zero Credit Card Storage & Local Browser Preferences',
          body: 'Hiace Medan does not collect or store credit card numbers on this website. Our site may use lightweight browser storage (localStorage) solely for interface preferences and internal CMS administration.',
        },
        {
          title: '4. Data Retention & Contact Rights',
          body: 'Reservation records are retained only as long as required for operational coordination and Indonesian accounting compliance. You may request correction or deletion of your personal contact details at any time by contacting our Medan office.',
        },
      ]
    : [
        {
          title: '1. Informasi yang Kami Kumpulkan',
          body: 'Saat Anda mengirimkan permintaan booking atau menghubungi kami melalui WhatsApp (+62 822-7750-8804) maupun email (reservasi@hiacemedan.com), kami hanya mengumpulkan data yang dibutuhkan untuk koordinasi perjalanan: nama, nomor telepon, lokasi/hotel penjemputan, nomor penerbangan (khusus jemput Bandara KNO), tanggal sewa, dan jumlah penumpang.',
        },
        {
          title: '2. Penggunaan Data Pelanggan',
          body: 'Data perjalanan Anda hanya digunakan untuk mengecek ketersediaan unit, menugaskan sopir, memantau jadwal kedatangan pesawat, serta menerbitkan invoice resmi. Kami tidak pernah menjual atau membagikan data kontak pelanggan kepada pihak ketiga untuk tujuan pemasaran.',
        },
        {
          title: '3. Keamanan Pembayaran & Penyimpanan Browser',
          body: 'Website Hiace Medan tidak memproses atau menyimpan data kartu kredit secara langsung. Situs ini hanya menggunakan penyimpanan browser standar (localStorage) untuk preferensi antarmuka dan pengelolaan konten internal.',
        },
        {
          title: '4. Penyimpanan Data & Hak Penghapusan',
          body: 'Catatan reservasi disimpan seperlunya untuk koordinasi operasional dan administrasi pembukuan. Anda berhak meminta pembaruan atau penghapusan data kontak pribadi Anda kapan saja melalui kantor kami di Medan.',
        },
      ];

  return (
    <>
      <PageHeroHeader
        eyebrow={isEn ? 'Data Protection' : 'Perlindungan Data'}
        title={isEn ? 'Privacy Policy' : 'Kebijakan Privasi'}
        subtitle={
          isEn
            ? 'How Hiace Medan handles your reservation details, WhatsApp inquiries, and personal privacy responsibly.'
            : 'Bagaimana Hiace Medan menjaga kerahasiaan data reservasi, komunikasi WhatsApp, dan privasi pelanggan secara bertanggung jawab.'
        }
      />
      <section className="px-[var(--side-pad)] py-10 sm:py-14 max-w-4xl">
        <div className="space-y-5">
          {sections.map((s) => (
            <article key={s.title} className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-6 shadow-sm">
              <h2 className="font-serif-display text-[20px] text-[#1d1a1c] mb-2">{s.title}</h2>
              <p className="text-[14px] leading-relaxed text-[#5c5156]">{s.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 p-6 rounded-[20px] bg-[#fffcf9] border border-[#1d1a1c]/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-[13.5px] text-[#5c5156]">
            <div className="font-semibold text-[#1d1a1c]">PT. INDONESIA TOUR CONNECT (Hiace Medan) — Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Kec. Percut Sei Tuan, Medan 20371</div>
            <div className="mt-0.5">NIB: 0510260076206 · AHU-A128322.AH.01.30.Tahun 2026 · Email: reservasi@hiacemedan.com · WhatsApp: +62 822-7750-8804</div>
          </div>
          <a
            href={`https://wa.me/${waNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1d1a1c] hover:bg-[#25a25a] text-white px-5 py-2.5 text-[12.5px] font-semibold transition shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{isEn ? 'Contact Admin' : 'Hubungi Admin'}</span>
          </a>
        </div>
      </section>
    </>
  );
}
