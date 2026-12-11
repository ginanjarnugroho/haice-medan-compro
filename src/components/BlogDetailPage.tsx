import { ArrowLeft, ArrowRight, BookOpen, Calendar, CheckCircle2, Clock, HelpCircle, Sparkles, Tag, UserCheck } from 'lucide-react';
import { getBlogs, type BlogPost } from '../data/blogs';
import type { Lang } from '../data/i18n';
import Footer from './Footer';

interface BlogDetailPageProps {
  post: BlogPost;
  allPosts: BlogPost[];
  lang: Lang;
  onBackHome: () => void;
  onSelectPost: (slug: string) => void;
  onOpenUnit: (unitId: number) => void;
  onToggleLanguage: (newLang: Lang) => void;
}

export default function BlogDetailPage({
  post,
  allPosts,
  lang,
  onBackHome,
  onSelectPost,
  onOpenUnit,
  onToggleLanguage,
}: BlogDetailPageProps) {
  const isEn = lang === 'en';
  const currentIdx = allPosts.findIndex((p) => p.slug === post.slug);
  const altPosts = getBlogs(isEn ? 'id' : 'en');
  const altSlug = currentIdx >= 0 && altPosts[currentIdx] ? altPosts[currentIdx].slug : post.slug;
  const altHref = isEn ? `/id/blog/${altSlug}` : `/blog/${altSlug}`;
  const relatedPosts = post.relatedSlugs
    .map((slug) => allPosts.find((p) => p.slug === slug))
    .filter((p): p is BlogPost => Boolean(p));

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] selection:bg-[#FFECE0] selection:text-[#1A1A1A]">
      {/* Sticky Editorial Navigation */}
      <header className="sticky top-0 z-40 border-b border-black/8 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[#1A1A1A] transition hover:border-black/25 hover:bg-black/5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{isEn ? 'Back to Haice Medan' : 'Kembali ke Haice Medan'}</span>
          </button>

          <div className="flex items-center gap-3">
            <a
              href={altHref}
              onClick={(e) => {
                e.preventDefault();
                onToggleLanguage(isEn ? 'id' : 'en');
              }}
              className="rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#1A1A1A] transition hover:bg-black/5"
            >
              {isEn ? 'ID' : 'EN'}
            </a>
            <button
              type="button"
              onClick={() => onOpenUnit(post.recommendedUnitId)}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#1A1A1A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#333333]"
            >
              <span>{isEn ? 'Book Recommended Unit' : 'Booking Unit Rekomendasi'}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Article */}
      <main className="mx-auto max-w-4xl px-4 pt-10 pb-20 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-black/55">
          <a
            href={isEn ? '/' : '/id'}
            onClick={(e) => {
              e.preventDefault();
              onBackHome();
            }}
            className="hover:text-black transition"
          >
            {isEn ? 'Home' : 'Beranda'}
          </a>
          <span>/</span>
          <span>{isEn ? 'Journal & Stories' : 'Jurnal & Cerita'}</span>
          <span>/</span>
          <span className="text-black/85 font-medium truncate max-w-[260px] sm:max-w-md">{post.title}</span>
        </nav>

        {/* Category & Meta */}
        <div className="mb-4 flex flex-wrap items-center gap-3 text-xs font-medium text-black/65">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFECE0] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8C431C]">
            <Tag className="h-3 w-3" />
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            <time dateTime={post.date}>{post.date}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
          <span className="inline-flex items-center gap-1.5 text-black/80">
            <UserCheck className="h-3.5 w-3.5 text-[#8C431C]" />
            {post.authorName}
          </span>
        </div>

        {/* H1 Title */}
        <h1 className="font-serif text-3xl leading-[1.15] tracking-tight text-[#1A1A1A] sm:text-5xl">
          {post.title}
        </h1>

        <p className="mt-5 text-base leading-relaxed text-black/70 sm:text-lg">
          {post.excerpt}
        </p>

        {/* Cover Visual */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm">
          <img
            src={post.img}
            alt={post.title}
            width={1200}
            height={630}
            className="h-[260px] w-full object-cover sm:h-[420px]"
            loading="eager"
          />
        </div>

        {/* AEO Direct Answer / TL;DR & Key Takeaways */}
        <section
          aria-label={isEn ? 'Quick Answer & Key Takeaways' : 'Ringkasan Cepat & Poin Penting'}
          className="mt-10 rounded-3xl border border-[#8C431C]/20 bg-[#FFF5EE] p-6 sm:p-8"
        >
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#8C431C]">
            {isEn ? 'Quick Answer (TL;DR)' : 'Jawaban Cepat (Ringkasan)'}
          </div>
          <p className="mt-2 text-[15.5px] leading-relaxed font-medium text-[#1A1A1A]">
            {post.tldr}
          </p>
          {post.keyTakeaways.length > 0 && (
            <ul className="mt-5 space-y-2.5 border-t border-[#8C431C]/15 pt-4">
              {post.keyTakeaways.map((point, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed text-black/80">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8C431C]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Article Body with Mutual Internal Backlinks */}
        <article className="mt-10 space-y-10">
          {post.sections.map((section, idx) => {
            const linkedPost = section.linkToSlug
              ? allPosts.find((p) => p.slug === section.linkToSlug)
              : undefined;

            const isHtml = /<[a-z][\s\S]*>/i.test(section.body);

            return (
              <section key={idx} className="space-y-3.5">
                {section.heading && (
                  <h2 className="font-serif text-2xl tracking-tight text-[#1A1A1A] sm:text-3xl">
                    {section.heading}
                  </h2>
                )}
                {isHtml ? (
                  <div
                    className="text-[15.5px] leading-[1.8] text-black/80 sm:text-[17px] space-y-4 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:sm:text-3xl [&_h2]:text-[#1A1A1A] [&_h2]:mt-6 [&_h2]:mb-2 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:text-[#1A1A1A] [&_h3]:mt-4 [&_h3]:mb-1.5 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-1.5 [&_a]:text-[#8C431C] [&_a]:underline [&_strong]:font-semibold [&_strong]:text-[#1A1A1A] [&_blockquote]:border-l-2 [&_blockquote]:border-[#8C431C] [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-black/70"
                    dangerouslySetInnerHTML={{ __html: section.body }}
                  />
                ) : (
                  <p className="text-[15.5px] leading-[1.8] text-black/80 sm:text-[17px]">
                    {section.body}
                  </p>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-2 space-y-2 rounded-2xl border border-black/8 bg-white p-5 text-[14.5px] text-black/80">
                    {section.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8C431C]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {linkedPost && (
                  <div className="pt-2">
                    <a
                      href={isEn ? `/blog/${linkedPost.slug}` : `/id/blog/${linkedPost.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectPost(linkedPost.slug);
                      }}
                      className="group flex items-center justify-between gap-4 rounded-2xl border border-[#8C431C]/20 bg-[#FFF5EE] p-4 transition hover:border-[#8C431C]/45 hover:bg-[#FFECE0]/70"
                    >
                      <div className="flex items-start gap-3">
                        <div className="mt-0.5 rounded-xl bg-white p-2 text-[#8C431C] shadow-xs">
                          <BookOpen className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8C431C]">
                            {isEn ? 'Related Guide' : 'Panduan Terkait'}
                          </div>
                          <div className="mt-0.5 text-sm font-semibold text-[#1A1A1A] group-hover:underline">
                            {section.linkLabel || linkedPost.title}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#8C431C] transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>
                )}
              </section>
            );
          })}
        </article>

        {/* Optional Comparison / Route Table (Table Snippet AEO) */}
        {post.comparisonTable && (
          <section className="mt-12 overflow-hidden rounded-3xl border border-black/10 bg-white shadow-xs">
            <div className="border-b border-black/10 bg-[#FAF9F6] px-6 py-4">
              <h3 className="font-serif text-xl text-[#1A1A1A]">{post.comparisonTable.caption}</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-black/10 bg-black/[0.02] text-xs uppercase tracking-wider text-black/60">
                  <tr>
                    {post.comparisonTable.headers.map((h, i) => (
                      <th key={i} className="px-6 py-3.5 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/8">
                  {post.comparisonTable.rows.map((row, ri) => (
                    <tr key={ri} className="hover:bg-black/[0.015]">
                      {row.map((cell, ci) => (
                        <td key={ci} className={`px-6 py-3.5 ${ci === 0 ? 'font-semibold text-[#1A1A1A]' : 'text-black/75'}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Per-Article FAQ Section (AEO & Voice Search) */}
        {post.faqs.length > 0 && (
          <section className="mt-14 space-y-4">
            <h2 className="font-serif text-2xl text-[#1A1A1A] sm:text-3xl">
              {isEn ? 'Frequently Asked Questions' : 'Pertanyaan yang Sering Diajukan'}
            </h2>
            <div className="space-y-3">
              {post.faqs.map((faq, fi) => (
                <div key={fi} className="rounded-2xl border border-black/10 bg-white p-5 sm:p-6">
                  <h3 className="flex items-start gap-2.5 text-base font-semibold text-[#1A1A1A]">
                    <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8C431C]" />
                    <span>{faq.q}</span>
                  </h3>
                  <p className="mt-2 pl-6.5 text-sm leading-relaxed text-black/75">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Author E-E-A-T Card */}
        <div className="mt-12 flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-black/45">
              {isEn ? 'Written & Verified By' : 'Ditulis & Diverifikasi Oleh'}
            </div>
            <div className="mt-0.5 text-base font-semibold text-[#1A1A1A]">{post.authorName}</div>
            <div className="text-xs text-black/60">{post.authorRole}</div>
          </div>
          <div className="text-xs text-black/55">
            {isEn ? 'Last updated:' : 'Diperbarui:'} <time dateTime={post.date}>{post.date}</time>
          </div>
        </div>

        {/* Recommended Unit CTA Card */}
        <div className="mt-10 rounded-3xl border border-black/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#8C431C]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{isEn ? 'Recommended Fleet for This Route' : 'Armada Rekomendasi untuk Rute Ini'}</span>
              </div>
              <h3 className="font-serif text-2xl text-[#1A1A1A]">
                {post.recommendedUnitName}
              </h3>
              <p className="text-sm text-black/65 max-w-xl">
                {isEn
                  ? 'Inspect cabin layout, interactive interior pins, and transparent driver-included rates.'
                  : 'Lihat detail kabin, titik fitur interior interaktif, dan estimasi tarif transparan dengan sopir.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenUnit(post.recommendedUnitId)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#1A1A1A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#333333]"
            >
              <span>{isEn ? 'Inspect Unit & Book' : 'Lihat Unit & Pesan'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Related Stories / Mutual Internal Backlinks */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 border-t border-black/10 pt-12">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#1A1A1A] sm:text-3xl">
                {isEn ? 'Continue Reading' : 'Baca Artikel Terkait'}
              </h2>
              <button
                type="button"
                onClick={onBackHome}
                className="text-xs font-semibold uppercase tracking-wider text-black/60 hover:text-black"
              >
                {isEn ? 'All Articles →' : 'Semua Artikel →'}
              </button>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {relatedPosts.map((rel) => (
                <a
                  key={rel.slug}
                  href={isEn ? `/blog/${rel.slug}` : `/id/blog/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectPost(rel.slug);
                  }}
                  className="group overflow-hidden rounded-2xl border border-black/10 bg-white transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-black/5">
                    <img
                      src={rel.img}
                      alt={rel.title}
                      width={800}
                      height={500}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5">
                    <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#8C431C]">
                      <span>{rel.category}</span>
                      <span>•</span>
                      <span>{rel.readTime}</span>
                    </div>
                    <h3 className="font-serif text-lg leading-snug text-[#1A1A1A] group-hover:underline">
                      {rel.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-black/65">
                      {rel.excerpt}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer lang={lang} />
    </div>
  );
}
