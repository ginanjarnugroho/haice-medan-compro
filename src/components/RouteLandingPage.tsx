import { MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import type { Lang } from '../data/i18n';
import type { FleetItem } from '../data/fleet';
import type { RouteLandingData } from '../data/routeLandingPages';
import type { ActivePage } from './SiteNavbar';

export default function RouteLandingPage({
  data,
  lang,
  fleet,
  waNumber,
  onNavigate,
  onOpenFleetDetail,
}: {
  data: RouteLandingData;
  lang: Lang;
  fleet: FleetItem[];
  waNumber: string;
  onNavigate: (page: ActivePage) => void;
  onOpenFleetDetail: (u: FleetItem) => void;
}) {
  const isEn = lang === 'en';
  const prefix = isEn ? '' : '/id';
  const recommendedUnits = data.unitIds.map((id) => fleet.find((f) => f.id === id)).filter(Boolean) as FleetItem[];

  return (
    <div className="bg-[#faf9f6]">
      {/* Simple, Punchy Hero Header */}
      <section className="pt-28 sm:pt-32 pb-12 px-[var(--side-pad)] bg-gradient-to-b from-[#f7d9c6]/50 to-[#faf9f6]">
        <div className="max-w-3xl space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">{data.eyebrow}</div>
          <h1 className="text-[clamp(30px,3.6vw,48px)] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#1d1a1c]">
            {data.title}
          </h1>
          <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#5c5156] max-w-2xl">{data.subtitle}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={`https://wa.me/${waNumber}?text=${encodeURIComponent(data.waPrefill)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 px-6 rounded-full bg-[#1d1a1c] hover:bg-[#25a25a] text-white text-[13px] font-bold transition"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isEn ? 'Book via WhatsApp' : 'Booking via WhatsApp'}</span>
            </a>
            <a
              href={`${prefix}/routes`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('routes');
              }}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-5 rounded-full border border-black/15 bg-white hover:bg-black/5 text-[#1d1a1c] text-[13px] font-semibold transition"
            >
              <span>{isEn ? 'Compare All Routes' : 'Lihat Semua Rute'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* 3 Quick Facts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
          {data.facts.map((f) => (
            <div
              key={f.label}
              className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-5 shadow-[0_6px_20px_rgba(110,60,50,0.04)]"
            >
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#685d61]">{f.label}</div>
              <div className="text-[20px] font-extrabold tracking-tight text-[#1d1a1c] mt-1">{f.value}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended Vehicles for This Route */}
      <section className="px-[var(--side-pad)] py-12 sm:py-16">
        <div className="mb-7">
          <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">
            {isEn ? 'RECOMMENDED UNITS' : 'ARMADA REKOMENDASI'}
          </div>
          <h2 className="text-[clamp(24px,2.4vw,34px)] font-extrabold tracking-[-0.02em] text-[#1d1a1c] mt-1">
            {data.fleetHeading || (isEn ? 'Best vehicles for this route.' : 'Unit terbaik untuk rute ini.')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recommendedUnits.map((u) => {
            const fleetHref = `${prefix}/fleet/${u.slug}`;
            return (
              <article
                key={u.id}
                className="bg-[#fffcf9] rounded-[18px] overflow-hidden border border-[#1d1a1c]/[0.08] shadow-[0_8px_24px_rgba(110,60,50,0.05)] flex flex-col justify-between group"
              >
                <a
                  href={fleetHref}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenFleetDetail(u);
                  }}
                  className="block"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#f4ece7]">
                    <img
                      src={u.img}
                      alt={u.name}
                      width={800}
                      height={550}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#685d61]">
                      {u.category} · {u.seats}
                    </div>
                    <h3 className="text-[19px] font-bold text-[#1d1a1c] mt-1 group-hover:underline">{u.name}</h3>
                    <p className="text-[12.5px] text-[#5c5156] mt-1 line-clamp-1">{u.cabin}</p>
                  </div>
                </a>
                <div className="px-5 pb-5 pt-3 border-t border-black/[0.06] flex items-center justify-between">
                  <div>
                    <span className="text-[15px] font-bold text-[#1d1a1c]">{u.price}</span>
                    <span className="text-[11px] text-[#685d61]">{isEn ? '/day' : '/hr'}</span>
                  </div>
                  <a
                    href={fleetHref}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenFleetDetail(u);
                    }}
                    className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#8C431C] hover:underline"
                  >
                    <span>{isEn ? 'Configure & Book' : 'Atur & Pesan'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Optional Rate Table & Coverage Sections (for Medan Car Rental pillar page) */}
      {data.rateTable && (
        <section className="px-[var(--side-pad)] pb-12 sm:pb-16">
          <div className="mb-6">
            <h2 className="text-[clamp(22px,2.3vw,32px)] font-extrabold tracking-[-0.02em] text-[#1d1a1c]">
              {data.rateTable.heading}
            </h2>
            <p className="text-[14px] text-[#5c5156] mt-1.5 max-w-2xl">{data.rateTable.sub}</p>
          </div>
          <div className="overflow-x-auto bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] shadow-[0_6px_20px_rgba(110,60,50,0.04)]">
            <table className="w-full text-left border-collapse text-[13.5px]">
              <thead>
                <tr className="border-b border-black/[0.08] text-[11px] uppercase tracking-[0.14em] text-[#685d61]">
                  <th className="py-3.5 px-5 font-bold">{isEn ? 'Vehicle' : 'Armada'}</th>
                  <th className="py-3.5 px-5 font-bold">{isEn ? 'Capacity' : 'Kapasitas'}</th>
                  <th className="py-3.5 px-5 font-bold">{isEn ? 'Recommended For' : 'Cocok Untuk'}</th>
                  <th className="py-3.5 px-5 font-bold">{isEn ? 'Daily Rate' : 'Tarif Harian'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {data.rateTable.rows.map((r) => (
                  <tr key={r.slug} className="hover:bg-[#fdf0e7]/50 transition-colors">
                    <td className="py-3.5 px-5 font-bold text-[#1d1a1c]">
                      <a href={`${prefix}/fleet/${r.slug}`} className="hover:underline text-[#8C431C]">
                        {r.unit}
                      </a>
                    </td>
                    <td className="py-3.5 px-5 text-[#5c5156]">{r.capacity}</td>
                    <td className="py-3.5 px-5 text-[#5c5156]">{r.bestFor}</td>
                    <td className="py-3.5 px-5 font-bold text-[#1d1a1c] whitespace-nowrap">{r.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {data.coverage && (
        <section className="px-[var(--side-pad)] pb-12 sm:pb-16">
          <div className="mb-6">
            <h2 className="text-[clamp(22px,2.3vw,32px)] font-extrabold tracking-[-0.02em] text-[#1d1a1c]">
              {data.coverage.heading}
            </h2>
            <p className="text-[14px] text-[#5c5156] mt-1.5 max-w-2xl">{data.coverage.sub}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.coverage.areas.map((a) => (
              <div key={a.title} className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[18px] p-5 shadow-[0_6px_20px_rgba(110,60,50,0.04)]">
                <div className="text-[15px] font-bold text-[#1d1a1c]">{a.title}</div>
                <p className="text-[13px] leading-relaxed text-[#5c5156] mt-2">{a.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Route Highlights & Concise FAQs */}
      <section className="bg-[#f4ece6]/80 px-[var(--side-pad)] py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">
              {isEn ? 'WHY THIS ROUTE' : 'RINGKASAN RUTE'}
            </div>
            <h2 className="text-[clamp(22px,2.2vw,30px)] font-extrabold tracking-[-0.02em] text-[#1d1a1c] mt-1 mb-5">
              {data.highlightsHeading || (isEn ? 'What is included.' : 'Keunggulan & fasilitas.')}
            </h2>
            <ul className="space-y-3.5">
              {data.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-[14px] leading-relaxed text-[#3e373a]">
                  <CheckCircle2 className="w-5 h-5 text-[#25a25a] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8C431C]">FAQ</div>
            <h2 className="text-[clamp(22px,2.2vw,30px)] font-extrabold tracking-[-0.02em] text-[#1d1a1c] mt-1 mb-5">
              {data.faqHeading || (isEn ? 'Quick answers.' : 'Pertanyaan singkat.')}
            </h2>
            <div className="space-y-3">
              {data.faqs.map((f, i) => (
                <details
                  key={f.q}
                  open={i === 0}
                  className="bg-[#fffcf9] border border-[#1d1a1c]/[0.08] rounded-[16px] overflow-hidden"
                >
                  <summary className="px-5 py-4 text-[14px] font-bold cursor-pointer list-none flex justify-between items-center gap-3">
                    <span>{f.q}</span>
                    <span className="text-[18px] text-[#685d61]">+</span>
                  </summary>
                  <p className="px-5 pb-4 text-[13.5px] leading-relaxed text-[#5c5156]">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
