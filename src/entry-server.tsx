import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { COPY, type Lang } from './data/i18n.ts';
import { getBlogs } from './data/blogs.ts';
import { getFleet } from './data/fleet.ts';

export function render({
  lang = 'en',
  blogSlug = null,
  fleetSlug = null,
  isAdmin = false,
}: {
  lang?: Lang;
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
            { '@type': 'ListItem', position: 2, name: lang === 'en' ? 'Fleet' : 'Armada', item: 'https://hiacemedan.com/#armada' },
          ],
        },
      ],
    })}</script>`,
    isBlogFound: !blogSlug && !fleetSlug,
  };
}
