import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import type { ActivePage } from './components/SiteNavbar.tsx';
import { COPY, type Lang } from './data/i18n.ts';
import { getBlogs } from './data/blogs.ts';
import { getFleet } from './data/fleet.ts';
import { getRouteLanding, type RouteSlug } from './data/routeLandingPages.ts';

const trimAtWord = (text: string, max: number) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max + 1);
  const idx = cut.lastIndexOf(' ');
  return (idx > max - 20 ? cut.slice(0, idx) : text.slice(0, max)).replace(/[,\s]+$/, '');
};

const fitTitle = (raw: string, l: Lang): string => {
  let t = raw.trim();
  if (t.length < 50) {
    const suffix = t.includes('Hiace Medan')
      ? (l === 'en' ? ' — Medan & Toba' : ' — Medan & Toba')
      : ' | Hiace Medan';
    t = `${t}${suffix}`;
  }
  return trimAtWord(t, 60);
};

const fitDesc = (raw: string, l: Lang): string => {
  let d = raw.trim();
  if (d.length < 140) {
    const base = d.endsWith('.') ? d : `${d}.`;
    const extras =
      l === 'en'
        ? [
            ' Reserve 24/7 at +62 822-7750-8804.',
            ' Book 24/7: +62 822-7750-8804.',
            ' Ready 24/7 in Medan.',
            ' Hiace Medan.',
          ]
        : [
            ' Pesan resmi 24 jam via Hiace Medan.',
            ' Info & booking: +62 822-7750-8804.',
            ' Siap 24 jam di Medan.',
            ' Hiace Medan.',
          ];
    for (const extra of extras) {
      if (base.length + extra.length <= 156) {
        d = base + extra;
        break;
      }
    }
  }
  return trimAtWord(d, 156);
};

const SUBPAGE_META: Record<
  Exclude<ActivePage, 'home' | RouteSlug>,
  {
    en: { title: string; desc: string; name: string };
    id: { title: string; desc: string; name: string };
  }
> = {
  about: {
    en: {
      title: 'About PT. INDONESIA TOUR CONNECT | Hiace Medan',
      desc: 'Official legal profile of Hiace Medan (PT. INDONESIA TOUR CONNECT, NIB 0510260076206) — licensed Toyota Hiace, chauffeur car rental & bus charter in Medan.',
      name: 'About Us',
    },
    id: {
      title: 'Tentang Kami — PT. INDONESIA TOUR CONNECT | Hiace Medan',
      desc: 'Profil resmi Hiace Medan (PT. INDONESIA TOUR CONNECT, NIB 0510260076206) — sewa Toyota Hiace, rental mobil dengan sopir & bus pariwisata resmi di Medan.',
      name: 'Tentang Kami',
    },
  },
  routes: {
    en: {
      title: 'Medan, Kualanamu & Lake Toba Routes Rates | Hiace Medan',
      desc: 'Transparent charter rates from Kualanamu Airport (KNO) to Medan CBD, Berastagi highlands, Parapat Lake Toba, and Samosir with travel time guide.',
      name: 'Routes & Rates',
    },
    id: {
      title: 'Rute & Tarif Wisata Medan, KNO, Danau Toba | Hiace Medan',
      desc: 'Tarif sewa Hiace transparan dari Bandara Kualanamu (KNO) ke Kota Medan, Berastagi, Danau Toba Parapat, hingga Samosir dengan estimasi waktu.',
      name: 'Rute & Tarif',
    },
  },
  blog: {
    en: {
      title: 'Medan & Lake Toba Travel Guides & Blog | Hiace Medan',
      desc: 'Local travel itineraries, Lake Toba 3D2N road trip guides, Berastagi highlands tips, and corporate transport insights by Hiace Medan dispatch.',
      name: 'Blog',
    },
    id: {
      title: 'Blog & Panduan Wisata Medan Danau Toba | Hiace Medan',
      desc: 'Panduan itinerary Danau Toba 3H2M, tips wisata Berastagi, transfer Bandara Kualanamu 24 jam, dan cerita perjalanan grup bersama Hiace Medan.',
      name: 'Blog',
    },
  },
  faq: {
    en: {
      title: 'Hiace & Bus Rental FAQ & Terms Guide | Hiace Medan',
      desc: 'Clear answers on driver-included charter, fuel and toll options, Kualanamu (KNO) airport pickup, overtime rates, and 24/7 WhatsApp booking support.',
      name: 'FAQ',
    },
    id: {
      title: 'FAQ & Ketentuan Sewa Hiace Bus Medan | Hiace Medan',
      desc: 'Pertanyaan umum sewa Hiace Medan: sistem sopir, paket BBM & tol, jemput Bandara Kualanamu (KNO), aturan overtime, dan cara booking WhatsApp 24 jam.',
      name: 'FAQ',
    },
  },
  contact: {
    en: {
      title: 'Contact Medan Dispatch & 24/7 WhatsApp | Hiace Medan',
      desc: 'Book Toyota Hiace or charter bus in Medan via 24/7 WhatsApp +62 822-7750-8804 or visit our official garage at Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Percut Sei Tuan, Medan.',
      name: 'Contact',
    },
    id: {
      title: 'Kontak Garasi Medan & WhatsApp 24 Jam | Hiace Medan',
      desc: 'Hubungi admin Hiace Medan 24 jam via WhatsApp +62 822-7750-8804 atau kunjungi garasi resmi kami di Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Percut Sei Tuan, Medan.',
      name: 'Kontak',
    },
  },
  terms: {
    en: {
      title: 'Rental Terms & Conditions — Charter Policy | Hiace Medan',
      desc: 'Read Hiace Medan rental terms covering chauffeur-included service, daily operating hours, Kualanamu flight delay guarantee, and overtime policy.',
      name: 'Terms & Conditions',
    },
    id: {
      title: 'Syarat & Ketentuan Sewa Armada Resmi | Hiace Medan',
      desc: 'Syarat & ketentuan sewa armada Hiace Medan: sistem dengan sopir, durasi harian, jaminan delay Bandara Kualanamu, dan aturan reschedule jadwal.',
      name: 'Syarat & Ketentuan',
    },
  },
  privacy: {
    en: {
      title: 'Customer Privacy Policy & Data Safety | Hiace Medan',
      desc: 'How Hiace Medan collects and protects your reservation details, WhatsApp inquiries, and personal data safely without storing payment card details.',
      name: 'Privacy Policy',
    },
    id: {
      title: 'Kebijakan Privasi & Keamanan Data Sewa | Hiace Medan',
      desc: 'Komitmen Hiace Medan dalam menjaga kerahasiaan data pemesanan, informasi penerbangan Kualanamu, dan privasi pelanggan selama perjalanan Anda.',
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
      title: 'Hiace Medan Studio CMS',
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
              name: 'Hiace Medan',
              url: 'https://hiacemedan.com/',
            },
          },
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['h1', 'article h2'],
          },
          publisher: {
            '@type': 'Organization',
            name: 'Hiace Medan',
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
      title: fitTitle(post.metaTitle, lang),
      description: fitDesc(post.metaDesc, lang),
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
    const unitTitle = baseUnitTitle.length <= 52 ? `${baseUnitTitle} | Hiace` : baseUnitTitle;
    const unitDesc =
      lang === 'en'
        ? `Book ${unit.name} (${unit.seats}) in Medan & Lake Toba from ${unit.price}/day with driver. ${unit.cabin}.`
        : `Sewa ${unit.name} (${unit.seats}) di Medan & Danau Toba mulai ${unit.price}/hari dengan sopir. ${unit.cabin}.`;
    const productJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Product',
          name: `${unit.name} (${unit.seats})`,
          description: unit.desc,
          image: ogImage,
          brand: { '@type': 'Brand', name: 'Hiace Medan' },
          offers: {
            '@type': 'Offer',
            price: String(unit.priceNum),
            priceCurrency: 'IDR',
            validFrom: '2026-01-01',
            priceValidUntil: '2027-12-31',
            availability: 'https://schema.org/InStock',
            url: canonical,
            shippingDetails: {
              '@type': 'OfferShippingDetails',
              shippingRate: {
                '@type': 'MonetaryAmount',
                value: 0,
                currency: 'IDR',
              },
              shippingDestination: {
                '@type': 'DefinedRegion',
                addressCountry: 'ID',
              },
              deliveryTime: {
                '@type': 'ShippingDeliveryTime',
                handlingTime: {
                  '@type': 'QuantitativeValue',
                  minValue: 0,
                  maxValue: 0,
                  unitCode: 'DAY',
                },
                transitTime: {
                  '@type': 'QuantitativeValue',
                  minValue: 0,
                  maxValue: 1,
                  unitCode: 'DAY',
                },
              },
            },
            hasMerchantReturnPolicy: {
              '@type': 'MerchantReturnPolicy',
              applicableCountry: 'ID',
              returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
              merchantReturnDays: 2,
              returnMethod: 'https://schema.org/ReturnAtKiosk',
              returnFees: 'https://schema.org/FreeReturn',
            },
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '100',
            bestRating: '5',
            worstRating: '1',
          },
          review: COPY[lang].reviewsSection.items.map((rev) => ({
            '@type': 'Review',
            author: { '@type': 'Person', name: rev.author },
            reviewRating: {
              '@type': 'Rating',
              ratingValue: '5',
              bestRating: '5',
            },
            reviewBody: rev.quote,
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'Beranda', item: lang === 'en' ? 'https://hiacemedan.com/' : 'https://hiacemedan.com/id' },
            { '@type': 'ListItem', position: 2, name: unit.name, item: canonical },
          ],
        },
      ],
    };
    return {
      html,
      title: fitTitle(unitTitle, lang),
      description: fitDesc(unitDesc, lang),
      canonical,
      ogImage,
      hreflangEn: `https://hiacemedan.com/fleet/${unit.slug}`,
      hreflangId: `https://hiacemedan.com/id/fleet/${unit.slug}`,
      jsonLd: `<script type="application/ld+json">${JSON.stringify(productJsonLd)}</script>`,
      isBlogFound: true,
    };
  }

  const routeLanding = getRouteLanding(page, lang);
  if (routeLanding) {
    const urlPath = lang === 'en' ? `/${routeLanding.slug}` : `/id/${routeLanding.slug}`;
    const canonical = `https://hiacemedan.com${urlPath}`;
    const routeJsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: routeLanding.title,
          description: routeLanding.subtitle,
          provider: {
            '@type': 'AutoRental',
            name: 'Hiace Medan',
            legalName: 'PT. INDONESIA TOUR CONNECT',
            alternateName: 'Indonesia Tour Connect | Rent Hiace Medan',
            telephone: '+62-822-7750-8804',
            email: 'reservasi@hiacemedan.com',
            url: 'https://hiacemedan.com/',
            image: 'https://hiacemedan.com/assets/hero-hiace.webp',
            priceRange: 'Rp 950.000 - Rp 4.500.000',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Kec. Percut Sei Tuan',
              addressLocality: 'Medan',
              addressRegion: 'Sumatera Utara',
              postalCode: '20371',
              addressCountry: 'ID',
            },
          },
          areaServed: ['Medan', 'Kualanamu Airport', 'Berastagi', 'Lake Toba', 'Samosir'],
          url: canonical,
        },
        {
          '@type': 'FAQPage',
          mainEntity: routeLanding.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: lang === 'en' ? 'Home' : 'Beranda', item: lang === 'en' ? 'https://hiacemedan.com/' : 'https://hiacemedan.com/id' },
            { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Routes' : 'Rute', item: lang === 'en' ? 'https://hiacemedan.com/routes' : 'https://hiacemedan.com/id/routes' },
            { '@type': 'ListItem', position: 3, name: routeLanding.title, item: canonical },
          ],
        },
      ],
    };
    return {
      html,
      title: fitTitle(routeLanding.metaTitle, lang),
      description: fitDesc(routeLanding.metaDesc, lang),
      canonical,
      ogImage: 'https://hiacemedan.com/assets/hero-hiace.webp',
      hreflangEn: `https://hiacemedan.com/${routeLanding.slug}`,
      hreflangId: `https://hiacemedan.com/id/${routeLanding.slug}`,
      jsonLd: `<script type="application/ld+json">${JSON.stringify(routeJsonLd)}</script>`,
      isBlogFound: !blogSlug && !fleetSlug,
    };
  }

  if (page !== 'home') {
    const meta = SUBPAGE_META[page as Exclude<ActivePage, 'home' | RouteSlug>][lang];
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
    } else if (page === 'contact' || page === 'routes') {
      graph.push({
        '@type': 'AutoRental',
        name: 'Hiace Medan',
        legalName: 'PT. INDONESIA TOUR CONNECT',
        alternateName: 'Indonesia Tour Connect | Rent Hiace Medan',
        identifier: [
          { '@type': 'PropertyValue', propertyID: 'NIB', value: '0510260076206' },
          { '@type': 'PropertyValue', propertyID: 'AHU', value: 'AHU-A128322.AH.01.30.Tahun 2026' },
        ],
        description: meta.desc,
        url: canonical,
        image: 'https://hiacemedan.com/assets/hero-hiace.webp',
        telephone: '+62-822-7750-8804',
        email: 'reservasi@hiacemedan.com',
        priceRange: 'Rp 950.000 - Rp 4.500.000',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Kec. Percut Sei Tuan',
          addressLocality: 'Medan',
          addressRegion: 'Sumatera Utara',
          postalCode: '20371',
          addressCountry: 'ID',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 3.6168322,
          longitude: 98.7543979,
        },
        hasMap: 'https://www.google.com/maps/place/Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan/@3.6174897,98.7553434,21z/data=!4m6!3m5!1s0x303137713e4a4a2f:0xedd2924a438eb322!8m2!3d3.6168322!4d98.7543979!16s%2Fg%2F11_13d4hqg?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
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
      title: fitTitle(meta.title, lang),
      description: fitDesc(meta.desc, lang),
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
    title: fitTitle(COPY[lang].metaTitle, lang),
    description: fitDesc(COPY[lang].metaDesc, lang),
    canonical: lang === 'en' ? 'https://hiacemedan.com/' : 'https://hiacemedan.com/id',
    ogImage: 'https://hiacemedan.com/assets/hero-hiace.webp',
    hreflangEn: 'https://hiacemedan.com/',
    hreflangId: 'https://hiacemedan.com/id',
    jsonLd: `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': 'https://hiacemedan.com/#organization',
          name: 'Hiace Medan',
          legalName: 'PT. INDONESIA TOUR CONNECT',
          alternateName: 'Indonesia Tour Connect | Rent Hiace Medan',
          url: 'https://hiacemedan.com/',
          logo: {
            '@type': 'ImageObject',
            url: 'https://hiacemedan.com/assets/logo-hiace-medan.png',
          },
          email: 'reservasi@hiacemedan.com',
          telephone: '+62-822-7750-8804',
          identifier: [
            { '@type': 'PropertyValue', propertyID: 'NIB', value: '0510260076206' },
            { '@type': 'PropertyValue', propertyID: 'AHU', value: 'AHU-A128322.AH.01.30.Tahun 2026' },
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Kec. Percut Sei Tuan',
            addressLocality: 'Medan',
            addressRegion: 'Sumatera Utara',
            postalCode: '20371',
            addressCountry: 'ID',
          },
          contactPoint: {
            '@type': 'ContactPoint',
            telephone: '+62-822-7750-8804',
            contactType: 'customer service',
            areaServed: 'ID',
            availableLanguage: ['Indonesian', 'English'],
          },
          sameAs: [
            'https://www.instagram.com/rentalhiacemedann/',
            'https://www.facebook.com/rentalhiacemedann/',
            'https://www.youtube.com/@RentalHiaceMedann',
            'https://www.tiktok.com/@rentalhiacemedann',
            'https://wa.me/6282277508804',
            'https://www.google.com/maps/place/Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan/@3.6174897,98.7553434,21z/data=!4m6!3m5!1s0x303137713e4a4a2f:0xedd2924a438eb322!8m2!3d3.6168322!4d98.7543979!16s%2Fg%2F11_13d4hqg',
          ],
        },
        {
          '@type': 'AutoRental',
          name: 'Hiace Medan',
          legalName: 'PT. INDONESIA TOUR CONNECT',
          alternateName: 'Indonesia Tour Connect | Rent Hiace Medan',
          identifier: [
            { '@type': 'PropertyValue', propertyID: 'NIB', value: '0510260076206' },
            { '@type': 'PropertyValue', propertyID: 'AHU', value: 'AHU-A128322.AH.01.30.Tahun 2026' },
          ],
          description: COPY[lang].metaDesc,
          url: lang === 'en' ? 'https://hiacemedan.com/' : 'https://hiacemedan.com/id',
          telephone: '+62-822-7750-8804',
          email: 'reservasi@hiacemedan.com',
          priceRange: 'Rp 950.000 - Rp 4.500.000',
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Sakinah Residence, Jl. Perbatasan No.9, Bandar Klippa, Kec. Percut Sei Tuan',
            addressLocality: 'Medan',
            addressRegion: 'Sumatera Utara',
            postalCode: '20371',
            addressCountry: 'ID',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 3.6168322,
            longitude: 98.7543979,
          },
          hasMap: 'https://www.google.com/maps/place/Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan/@3.6174897,98.7553434,21z/data=!4m6!3m5!1s0x303137713e4a4a2f:0xedd2924a438eb322!8m2!3d3.6168322!4d98.7543979!16s%2Fg%2F11_13d4hqg?hl=id&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D',
          openingHoursSpecification: {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '00:00',
            closes: '23:59',
          },
          image: 'https://hiacemedan.com/assets/hero-hiace.webp',
          areaServed: ['Medan', 'Kualanamu Airport', 'Berastagi', 'Lake Toba', 'Samosir'],
          sameAs: [
            'https://www.instagram.com/rentalhiacemedann/',
            'https://www.facebook.com/rentalhiacemedann/',
            'https://www.youtube.com/@RentalHiaceMedann',
            'https://www.tiktok.com/@rentalhiacemedann',
            'https://wa.me/6282277508804',
            'https://www.google.com/maps/place/Indonesia+Tour+Connect+%7C+Rent+Hiace+Medan/@3.6174897,98.7553434,21z/data=!4m6!3m5!1s0x303137713e4a4a2f:0xedd2924a438eb322!8m2!3d3.6168322!4d98.7543979!16s%2Fg%2F11_13d4hqg',
          ],
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '100',
            bestRating: '5',
            worstRating: '1',
          },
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
            { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Fleet' : 'Armada', item: lang === 'en' ? 'https://hiacemedan.com/#armada' : 'https://hiacemedan.com/id#armada' },
          ],
        },
      ],
    })}</script>`,
    isBlogFound: !blogSlug && !fleetSlug,
  };
}
