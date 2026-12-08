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
}: {
  lang?: Lang;
  blogSlug?: string | null;
  fleetSlug?: string | null;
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
      />
    </StrictMode>,
  );

  if (post) {
    const urlPath = lang === 'en' ? `/blog/${post.slug}` : `/id/blog/${post.slug}`;
    const canonical = `https://haicemedan.com${urlPath}`;
    const ogImage = `https://haicemedan.com${post.img}`;
    const postIdx = blogs.findIndex((b) => b.slug === post.slug);
    const enPost = getBlogs('en')[postIdx];
    const idPost = getBlogs('id')[postIdx];
    const hreflangEn = enPost ? `https://haicemedan.com/blog/${enPost.slug}` : 'https://haicemedan.com/';
    const hreflangId = idPost ? `https://haicemedan.com/id/blog/${idPost.slug}` : 'https://haicemedan.com/id';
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
              url: 'https://haicemedan.com/',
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
              url: 'https://haicemedan.com/assets/hero-hiace.webp',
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
              item: lang === 'en' ? 'https://haicemedan.com/' : 'https://haicemedan.com/id',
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
    const canonical = `https://haicemedan.com${urlPath}`;
    const ogImage = `https://haicemedan.com${unit.img}`;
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
      hreflangEn: `https://haicemedan.com/fleet/${unit.slug}`,
      hreflangId: `https://haicemedan.com/id/fleet/${unit.slug}`,
      jsonLd: `<script type="application/ld+json">${JSON.stringify(productJsonLd)}</script>`,
      isBlogFound: true,
    };
  }

  return {
    html,
    title: COPY[lang].metaTitle,
    description: COPY[lang].metaDesc,
    canonical: lang === 'en' ? 'https://haicemedan.com/' : 'https://haicemedan.com/id',
    ogImage: 'https://haicemedan.com/assets/hero-hiace.webp',
    hreflangEn: 'https://haicemedan.com/',
    hreflangId: 'https://haicemedan.com/id',
    jsonLd: '',
    isBlogFound: !blogSlug && !fleetSlug,
  };
}
