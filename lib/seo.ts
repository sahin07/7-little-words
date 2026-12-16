import type { Metadata } from 'next';

export const SITE_NAME = '7LittleWord';
export const SITE_DOMAIN = 'https://7littleword.com';

export function getBaseUrl(): string {
  const envUrl = process.env.APP_URL?.trim();
  if (envUrl && /^https?:\/\//.test(envUrl)) {
    return envUrl.replace(/\/$/, '');
  }
  return SITE_DOMAIN;
}

export function buildCanonical(pathname: string): string {
  const cleanPath = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const withTrailing = cleanPath === '/' ? '/' : cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`;
  return `${SITE_DOMAIN}${withTrailing}`;
}

export function buildPageMetadata({
  title,
  description,
  pathname,
  noIndex = false,
  ogType = 'website',
  absoluteTitle = false,
  image,
  ogTitle,
  ogDescription,
  twitterDescription,
}: {
  title: string;
  description: string;
  pathname: string;
  noIndex?: boolean;
  ogType?: 'website' | 'article';
  absoluteTitle?: boolean;
  image?: { url: string; width: number; height: number; alt: string };
  ogTitle?: string;
  ogDescription?: string;
  twitterDescription?: string;
}): Metadata {
  const canonical = buildCanonical(pathname);
  const fullImageUrl = image
    ? image.url.startsWith('http')
      ? image.url
      : `${SITE_DOMAIN}${image.url.startsWith('/') ? image.url : `/${image.url}`}`
    : undefined;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    authors: [{ name: SITE_NAME }],
    alternates: {
      canonical,
    },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: ogTitle ?? title,
      description: ogDescription ?? description,
      url: canonical,
      siteName: SITE_NAME,
      type: ogType,
      ...(fullImageUrl && image
        ? {
            images: [
              {
                url: fullImageUrl,
                width: image.width,
                height: image.height,
                alt: image.alt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle ?? title,
      description: twitterDescription ?? ogDescription ?? description,
      ...(fullImageUrl ? { images: [fullImageUrl] } : {}),
    },
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_DOMAIN}/#website`,
    name: SITE_NAME,
    alternateName: ['7 Little Word', '7LittleWord.com'],
    url: `${SITE_DOMAIN}/`,
    description:
      'Independent 7 Little Words reference, clue finder, puzzle archive, and solving blog.',
    inLanguage: 'en',
    publisher: { '@id': `${SITE_DOMAIN}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_DOMAIN}/clue-finder/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_DOMAIN}/#organization`,
    name: SITE_NAME,
    url: `${SITE_DOMAIN}/`,
    description:
      'An independent word-puzzle informational website providing curated clue definitions, archive navigation, and solving strategies.',
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_DOMAIN}/images/7-little-words-social.jpg`,
    },
    sameAs: [],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      url: `${SITE_DOMAIN}/contact/`,
    },
  };
}

/** Hub link list for the homepage (answers / tools / blog). */
export function siteNavItemListJsonLd({
  name,
  pathname,
  links,
}: {
  name: string;
  pathname: string;
  links: Array<{ name: string; path: string }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: buildCanonical(pathname),
    numberOfItems: links.length,
    itemListElement: links.map((link, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: link.name,
      url: buildCanonical(link.path),
    })),
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const lastItem = items[items.length - 1];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    ...(lastItem ? { '@id': `${buildCanonical(lastItem.path)}#breadcrumb` } : {}),
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonical(item.path),
    })),
  };
}

export function articleJsonLd({
  title,
  description,
  pathname,
  image,
  datePublished,
  dateModified,
  authorName = SITE_NAME,
  authorUrl = `${SITE_DOMAIN}/about/`,
  wordCount,
  articleSection,
}: {
  title: string;
  description: string;
  pathname: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  authorUrl?: string;
  wordCount?: number;
  articleSection?: string;
}) {
  const canonical = buildCanonical(pathname);
  const imageUrl = image
    ? image.startsWith('http')
      ? image
      : `${SITE_DOMAIN}${image.startsWith('/') ? image : `/${image}`}`
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    url: canonical,
    inLanguage: 'en',
    isAccessibleForFree: true,
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : datePublished ? { dateModified: datePublished } : {}),
    ...(wordCount ? { wordCount } : {}),
    ...(articleSection ? { articleSection } : {}),
    ...(imageUrl
      ? {
          image: [imageUrl],
        }
      : {}),
    author: {
      '@type': 'Organization',
      name: authorName,
      url: authorUrl,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_DOMAIN}/`,
    },
  };
}

export function faqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function webPageJsonLd({
  name,
  description,
  pathname,
  image,
  dateModified,
}: {
  name: string;
  description: string;
  pathname: string;
  image?: string;
  dateModified?: string;
}) {
  const canonical = buildCanonical(pathname);
  const imageUrl = image
    ? image.startsWith('http')
      ? image
      : `${SITE_DOMAIN}${image.startsWith('/') ? image : `/${image}`}`
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name,
    description,
    isPartOf: {
      '@id': `${SITE_DOMAIN}/#website`,
    },
    about: { '@id': `${SITE_DOMAIN}/#organization` },
    breadcrumb: {
      '@id': `${canonical}#breadcrumb`,
    },
    inLanguage: 'en',
    isAccessibleForFree: true,
    ...(dateModified ? { dateModified } : {}),
    ...(imageUrl
      ? {
          primaryImageOfPage: {
            '@type': 'ImageObject',
            url: imageUrl,
          },
        }
      : {}),
  };
}

/** ItemList of clue URLs for a day answers page (deep interlinking signal). */
export function clueItemListJsonLd({
  name,
  pathname,
  clues,
}: {
  name: string;
  pathname: string;
  clues: Array<{ clue: string; slug: string }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: buildCanonical(pathname),
    numberOfItems: clues.length,
    itemListElement: clues.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: c.clue,
      url: buildCanonical(`/clues/${c.slug}`),
    })),
  };
}
