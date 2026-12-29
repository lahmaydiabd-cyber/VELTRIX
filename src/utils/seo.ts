import {
  buildLocalizedPath,
  NO_INDEX_PAGES,
  SITE_CONFIG,
  type Locale,
  type PageSlug,
} from '../config/site';
import type { Dictionary, FaqItem } from '../i18n/types';

export function isNoIndexPage(page: PageSlug): boolean {
  return (NO_INDEX_PAGES as readonly PageSlug[]).includes(page);
}

export function getRobotsDirective(page: PageSlug): string {
  return isNoIndexPage(page) ? 'noindex, nofollow' : 'index, follow';
}

export function resolveRuntimeOrigin(): string {
  // Only emit canonical/hreflang/absolute URLs when a real production domain is configured via VITE_SITE_URL.
  return SITE_CONFIG.seo.siteUrl || '';
}

export function buildAbsoluteUrl(origin: string, path: string): string {
  if (!origin) {
    return '';
  }
  const normalizedOrigin = origin.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedOrigin}${normalizedPath}`;
}

export interface ArticleSeoInput {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  breadcrumbLabel: string;
  publishedAt: string;
  updatedAt: string;
  alternatePaths: Partial<Record<Locale, string>>;
  visibleFaqItems?: FaqItem[];
}

export interface StructuredDataInput {
  locale: Locale;
  page: PageSlug;
  dict: Dictionary;
  origin: string;
  /** Pass the exact FAQ items rendered visibly on the current page. */
  visibleFaqItems?: FaqItem[];
  /** Present when rendering an individual published guide article. */
  article?: ArticleSeoInput;
}

export function buildStructuredData({
  locale,
  page,
  dict,
  origin,
  visibleFaqItems,
  article,
}: StructuredDataInput): Record<string, unknown> {
  const pageSeo = dict.seo[page];
  const canonicalPath = article ? article.canonicalPath : buildLocalizedPath(locale, page);
  const canonicalUrl = buildAbsoluteUrl(origin, canonicalPath);
  const homeUrl = buildAbsoluteUrl(origin, buildLocalizedPath(locale, 'home'));
  const guidesIndexUrl = buildAbsoluteUrl(origin, buildLocalizedPath(locale, 'guides'));
  const ogImageUrl = buildAbsoluteUrl(origin, SITE_CONFIG.seo.defaultOgImagePath);
  const availableLanguages = SITE_CONFIG.supportedLocales.map(
    (loc) => SITE_CONFIG.localeMeta[loc].englishName
  );

  const orgId = origin ? `${origin}/#organization` : '#organization';
  const websiteId = origin ? `${origin}/#website` : '#website';

  const contactPoint: Record<string, unknown> = {
    '@type': 'ContactPoint',
    contactType: 'customer support',
    availableLanguage: availableLanguages,
  };
  if (SITE_CONFIG.contact.supportEmail) {
    contactPoint.email = SITE_CONFIG.contact.supportEmail;
  }

  const organization: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': orgId,
    name: SITE_CONFIG.brandName,
    description: dict.brand.tagline,
    contactPoint,
  };
  if (origin) {
    organization.url = origin;
    organization.logo = ogImageUrl;
  }

  const website: Record<string, unknown> = {
    '@type': 'WebSite',
    '@id': websiteId,
    name: SITE_CONFIG.brandName,
    description: dict.seo.home.description,
    inLanguage: SITE_CONFIG.localeMeta[locale].hreflang,
    publisher: { '@id': orgId },
  };
  if (origin) {
    website.url = homeUrl || origin;
  }

  const breadcrumbItems: Record<string, unknown>[] = [
    {
      '@type': 'ListItem',
      position: 1,
      name: dict.seo.home.breadcrumbLabel,
      ...(homeUrl ? { item: homeUrl } : {}),
    },
  ];
  if (article) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: dict.seo.guides.breadcrumbLabel,
      ...(guidesIndexUrl ? { item: guidesIndexUrl } : {}),
    });
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 3,
      name: article.breadcrumbLabel,
      ...(canonicalUrl ? { item: canonicalUrl } : {}),
    });
  } else if (page !== 'home') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: pageSeo.breadcrumbLabel,
      ...(canonicalUrl ? { item: canonicalUrl } : {}),
    });
  }

  const graph: Record<string, unknown>[] = [
    organization,
    website,
    {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems,
    },
  ];

  if (article) {
    const blogPosting: Record<string, unknown> = {
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.description,
      inLanguage: SITE_CONFIG.localeMeta[locale].hreflang,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      author: { '@id': orgId },
      publisher: { '@id': orgId },
      isPartOf: { '@id': websiteId },
    };
    if (canonicalUrl) {
      blogPosting.mainEntityOfPage = canonicalUrl;
      blogPosting.url = canonicalUrl;
    }
    if (ogImageUrl) {
      blogPosting.image = ogImageUrl;
    }
    graph.push(blogPosting);
  } else if (page === 'home' || page === 'plans' || page === 'devices' || page === 'how-it-works') {
    // Keep valid Service structured data without single-currency static Offer/Product pricing,
    // because actual pricing is country-dependent (EUR, USD, GBP, SEK) with no exchange-rate conversion.
    // No invented ratings, reviews, customer counts, certifications, or uptime claims.
    graph.push({
      '@type': 'Service',
      name:
        page === 'home' || page === 'plans'
          ? `${SITE_CONFIG.brandName} IPTV Subscription Service`
          : `${SITE_CONFIG.brandName} — ${pageSeo.breadcrumbLabel}`,
      serviceType: 'IPTV Subscription',
      description: pageSeo.description,
      provider: { '@id': orgId },
      inLanguage: SITE_CONFIG.localeMeta[locale].hreflang,
      ...(page === 'home' || page === 'plans'
        ? {
            availableChannel: {
              '@type': 'ServiceChannel',
              serviceLocation: {
                '@type': 'Place',
                name: dict.footer.marketsServed,
              },
            },
          }
        : {}),
    });
  }

  // Only emit FAQPage when FAQ items are actually visible on this page.
  const faqList = article
    ? (article.visibleFaqItems ?? [])
    : (visibleFaqItems ?? (page === 'faq' ? dict.faqSection.items : []));

  if (
    faqList.length > 0 &&
    (article || page === 'faq' || page === 'home' || page === 'how-it-works')
  ) {
    graph.push({
      '@type': 'FAQPage',
      inLanguage: SITE_CONFIG.localeMeta[locale].hreflang,
      mainEntity: faqList.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
