import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import type { ActivePage } from './components/SiteNavbar.tsx';
import { COPY, type Lang } from './data/i18n.ts';
import { getBlogs } from './data/blogs.ts';
import { getFleet } from './data/fleet.ts';

const SUBPAGE_META: Record<
  Exclude<ActivePage, 'home'>,
  {
    en: { title: string; desc: string; name: string };
    id: { title: string; desc: string; name: string };
  }
> = {
  fleet: {
    en: {
      title: 'Fleet & Rates — Hiace & Bus Rental | Haice Medan',
      desc: 'Compare Toyota Hiace Premio Luxury, Commuter, Isuzu Elf Long, Big Bus SHD, and Alphard VIP with licensed driver in Medan & Lake Toba.',
      name: 'Fleet',
    },
    id: {
      title: 'Armada & Harga Sewa Hiace Medan | Haice Medan',
      desc: 'Daftar lengkap Toyota Hiace Premio Luxury, Commuter, Isuzu Elf Long, Bus Pariwisata SHD, dan Alphard VIP dengan sopir profesional di Medan.',
      name: 'Armada',
    },
  },
  routes: {
    en: {
      title: 'Routes & Tour Rates — KNO & Toba | Haice Medan',
      desc: 'Transparent charter rates from Kualanamu Airport (KNO) to Medan CBD, Berastagi, Parapat Lake Toba, and Samosir Island with travel time guide.',
      name: 'Routes & Rates',
    },
    id: {
      title: 'Rute & Tarif Paket Wisata Medan | Haice Medan',
      desc: 'Tarif sewa Hiace transparan dari Bandara Kualanamu (KNO) ke Kota Medan, Berastagi, Danau Toba Parapat, hingga Samosir lengkap estimasi waktu.',
      name: 'Rute & Tarif',
    },
  },
  blog: {
    en: {
      title: 'Medan & Lake Toba Travel Blog | Haice Medan',
      desc: 'Local travel itineraries, Lake Toba 3D2N road trip guides, Berastagi tips, and corporate transport insights by Haice Medan.',
      name: 'Blog',
    },
    id: {
      title: 'Blog Wisata Medan & Danau Toba | Haice Medan',
      desc: 'Panduan itinerary Danau Toba 3H2M, tips wisata Berastagi, transfer Kualanamu, dan cerita perjalanan grup bersama Haice Medan.',
      name: 'Blog',
    },
  },
  faq: {
    en: {
      title: 'Rental FAQ & Terms — Haice Medan',
      desc: 'Answers on driver-included charter, fuel and toll options, airport pickup at Kualanamu (KNO), overtime rates, and 24/7 WhatsApp booking.',
      name: 'FAQ',
    },
    id: {
      title: 'FAQ & Ketentuan Sewa Hiace | Haice Medan',
      desc: 'Pertanyaan umum sewa Hiace Medan: sistem sopir, paket BBM & tol, jemput Bandara Kualanamu (KNO), ketentuan durasi, dan cara booking 24 jam.',
      name: 'FAQ',
    },
  },
  contact: {
    en: {
      title: 'Contact & 24/7 WhatsApp Dispatch | Haice Medan',
      desc: 'Book Toyota Hiace or charter bus in Medan via 24/7 WhatsApp +62 822-7750-8804 or visit our garage at Jl. Sisingamangaraja No. 128, Medan.',
      name: 'Contact',
    },
    id: {
      title: 'Kontak & Booking WhatsApp 24 Jam | Haice Medan',
      desc: 'Hubungi admin Haice Medan 24 jam via WhatsApp +62 822-7750-8804 atau kunjungi garasi resmi di Jl. Sisingamangaraja No. 128, Kota Medan.',
      name: 'Kontak',
    },
  },
  terms: {
    en: {
      title: 'Terms & Conditions — Charter Policy | Haice Medan',
      desc: 'Read Haice Medan rental terms: chauffeur-included service, daily operating hours, Kualanamu flight delay guarantee, and overtime policy.',
      name: 'Terms & Conditions',
    },
    id: {
      title: 'Syarat & Ketentuan Sewa Hiace | Haice Medan',
      desc: 'Syarat & ketentuan sewa armada Haice Medan: sistem dengan sopir, durasi harian, jaminan delay Bandara Kualanamu, dan ketentuan reschedule.',
      name: 'Syarat & Ketentuan',
    },
  },
  privacy: {
    en: {
      title: 'Privacy Policy — Data Protection | Haice Medan',
      desc: 'How Haice Medan collects and protects your reservation details, WhatsApp inquiries, and personal data without storing payment card details.',
      name: 'Privacy Policy',
    },
    id: {
      title: 'Kebijakan Privasi Pelanggan | Haice Medan',
      desc: 'Komitmen Haice Medan dalam menjaga kerahasiaan data pemesanan, informasi penerbangan Kualanamu, dan privasi pelanggan selama perjalanan.',
      name: 'Kebijakan Privasi',
    },
  },
};

export function render({
  lang = 'en',
  page = 'home',
  blogSlug = null,
  fleetSlug = null,
  isAdmin = false,
}: {
  lang?: Lang;
  page?: ActivePage;
  blogSlug?: string | null;
  fleetSlug?: string | null;
  isAdmin?: boolean;
} = {}) {
  const blogs = getBlogs(lang);
  const post = blogSlug ? blogs.find((b) => b.slug === blogSlug) || null : null;
  const fleet = getFleet(lang);
  const unit = fleetSlug ? fleet.find((f) => f.slug === fleetSlug) || null : null;

  const html = renderToString(
    <StrictMode>
      <App
        initialLang={lang}
        initialPage={page}
        initialBlogSlug={post ? post.slug : null}
        initialFleetSlug={unit ? unit.slug : null}
        initialAdmin={isAdmin}
      />
    </StrictMode>,
  );

  if (isAdmin) {
    return {
      html,
      title: 'Haice Medan Studio CMS',
      description: 'Internal fleet catalog and manual blog manager.',
      canonical: 'https://hiacemedan.com/admin/',
      ogImage: 'https://hiacemedan.com/assets/hero-hiace.webp',
      hreflangEn: 'https://hiacemedan.com/',
      hreflangId: 'https://hiacemedan.com/id',
      jsonLd: '',
      isBlogFound: true,
    };
  }

  if (post) {
    const urlPath = lang === 'en' ? `/blog/${post.slug}` : `/id/blog/${post.slug}`;
    const canonical = `https://hiacemedan.com${urlPath}`;
    const ogImage = `https://hiacemedan.com${post.img}`;
    const postIdx = blogs.findIndex((b) => b.slug === post.slug);
    const enPost = getBlogs('en')[postIdx];
    const idPost = getBlogs('id')[postIdx];
    const hreflangEn = enPost ? `https://hiacemedan.com/blog/${enPost.slug}` : 'https://hiacemedan.com/';
    const hreflangId = idPost ? `https://hiacemedan.com/id/blog/${idPost.slug}` : 'https://hiacemedan.com/id';
    const blogJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.metaDesc,
          image: ogImage,
          datePublished: post.date,
          dateModified: post.date,
          inLanguage: lang === 'en' ? 'en-US' : 'id-ID',
          keywords: post.keyword,
          author: {
            '@type': 'Person',
            name: post.authorName,
            jobTitle: post.authorRole,
            worksFor: {
              '@type': 'Organization',
              name: 'Haice Medan',
              url: 'https://hiacemedan.com/',
            },
          },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'article h2'],
          },
          publisher: {
            '@type': 'Organization',
            name: 'Haice Medan',
            logo: {
              '@type': 'ImageObject',
              url: 'https://hiacemedan.com/assets/hero-hiace.webp',
            },
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonical,
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: lang === 'en' ? 'Home' : 'Beranda',
              item: lang === 'en' ? 'https://hiacemedan.com/' : 'https://hiacemedan.com/id',
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: post.category,
              item: canonical,
            },
            {
              '@type': 'ListItem',
              position: 3,
              name: post.title,
              item: canonical,
            },
          ],
        },
        ...(post.faqs.length > 0
          ? [
              {
                '@type': 'FAQPage',
                mainEntity: post.faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: f.a,
                  },
                })),
              },
            ]
          : []),
      ],
    };

    return {
      html,
      title: post.metaTitle,
      description: post.metaDesc,
      canonical,
      ogImage,
      hreflangEn,
      hreflangId,
      jsonLd: `<script type="application/ld+json">${JSON.stringify(blogJsonLd)}</script>`,
      isBlogFound: true,
    };
  }

  if (unit) {
    const urlPath = lang === 'en' ? `/fleet/${unit.slug}` : `/id/fleet/${unit.slug}`;
    const canonical = `https://hiacemedan.com${urlPath}`;
    const ogImage = `https://hiacemedan.com${unit.img}`;
    const baseUnitTitle =
      lang === 'en'
        ? `${unit.name} Rental Medan (${unit.seats})`
        : `Sewa ${unit.name} Medan (${unit.seats})`;
    const unitTitle = baseUnitTitle.length <= 52 ? `${baseUnitTitle} | Haice` : baseUnitTitle;
    const unitDesc =
      lang === 'en'
        ? `Book ${unit.name} (${unit.seats}) in Medan & Lake Toba from ${unit.price}/day with driver. ${unit.cabin}.`
        : `Sewa ${unit.name} (${unit.seats}) di Medan & Danau Toba mulai ${unit.price}/hari dengan sopir. ${unit.cabin}.`;
    const productJsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: `${unit.name} (${unit.seats})`,
      description: unit.desc,
      image: ogImage,
      brand: { '@type': 'Brand', name: 'Haice Medan' },
      offers: {
        '@type': 'Offer',
        price: String(unit.priceNum),
        priceCurrency: 'IDR',
        availability: 'https://schema.org/InStock',
        url: canonical,
      },
    };
    return {
      html,
      title: unitTitle,
      description: unitDesc.slice(0, 155),
      canonical,
      ogImage,
      hreflangEn: `https://hiacemedan.com/fleet/${unit.slug}`,
      hreflangId: `https://hiacemedan.com/id/fleet/${unit.slug}`,
      jsonLd: `<script type="application/ld+json">${JSON.stringify(productJsonLd)}</script>`,
      isBlogFound: true,
    };
  }

  if (page !== 'home') {
    const meta = SUBPAGE_META[page][lang];
    const urlPath = lang === 'en' ? `/${page}` : `/id/${page}`;
    const canonical = `https://hiacemedan.com${urlPath}`;
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'Beranda', item: lang === 'en' ? 'https://hiacemedan.com/' : 'https://hiacemedan.com/id' },
          { '@type': 'ListItem', position: 2, name: meta.name, item: canonical },
        ],
      },
    ];
    if (page === 'faq') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: COPY[lang].faqSection.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      });
    } else if (page === 'contact' || page === 'fleet' || page === 'routes') {
      graph.push({
        '@type': 'AutoRental',
        name: 'Haice Medan',
        description: meta.desc,
        url: canonical,
        telephone: '+62-822-7750-8804',
        email: 'reservasi@hiacemedan.com',
        priceRange: 'Rp 1.350.000 - Rp 4.500.000',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Jl. Sisingamangaraja No. 128, Harjosari',
          addressLocality: 'Medan',
          addressRegion: 'Sumatera Utara',
          postalCode: '20147',
          addressCountry: 'ID',
        },
      });
    } else if (page === 'blog') {
      graph.push({
        '@type': 'CollectionPage',
        name: meta.name,
        description: meta.desc,
        url: canonical,
      });
    }
    return {
      html,
      title: meta.title,
      description: meta.desc.slice(0, 155),
      canonical,
      ogImage: 'https://hiacemedan.com/assets/hero-hiace.webp',
      hreflangEn: `https://hiacemedan.com/${page}`,
      hreflangId: `https://hiacemedan.com/id/${page}`,
      jsonLd: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>`,
      isBlogFound: !blogSlug && !fleetSlug,
    };
  }

  return {
    html,
    title: COPY[lang].metaTitle,
    description: COPY[lang].metaDesc,
    canonical: lang === 'en' ? 'https://hiacemedan.com/' : 'https://hiacemedan.com/id',
    ogImage: 'https://hiacemedan.com/assets/hero-hiace.webp',
    hreflangEn: 'https://hiacemedan.com/',
    hreflangId: 'https://hiacemedan.com/id',
    jsonLd: `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AutoRental',
          name: 'Haice Medan',
          description: COPY[lang].metaDesc,
          url: lang === 'en' ? 'https://hiacemedan.com/' : 'https://hiacemedan.com/id',
          telephone: '+62-822-7750-8804',
          email: 'reservasi@hiacemedan.com',
          priceRange: 'Rp 1.350.000 - Rp 4.500.000',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Jl. Sisingamangaraja No. 128, Harjosari',
            addressLocality: 'Medan',
            addressRegion: 'Sumatera Utara',
            postalCode: '20147',
            addressCountry: 'ID',
          },
          areaServed: ['Medan', 'Kualanamu Airport', 'Berastagi', 'Lake Toba', 'Samosir'],
          sameAs: ['https://www.instagram.com/haicemedan', 'https://wa.me/6282277508804'],
          speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', '.hm-slide-title'] },
        },
        {
          '@type': 'FAQPage',
          mainEntity: COPY[lang].faqSection.items.map((item) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: item.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'Beranda', item: lang === 'en' ? 'https://hiacemedan.com/' : 'https://hiacemedan.com/id' },
            { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Fleet' : 'Armada', item: lang === 'en' ? 'https://hiacemedan.com/fleet' : 'https://hiacemedan.com/id/fleet' },
          ],
        },
      ],
    })}</script>`,
    isBlogFound: !blogSlug && !fleetSlug,
  };
}
