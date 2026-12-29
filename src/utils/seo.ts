import {
  buildLocalizedPath,
  NO_INDEX_PAGES,
  SITE_CONFIG,
  SUBSCRIPTION_PLANS,
  type CurrencyCode,
  type Locale,
  type PageSlug,
} from '../config/site';
import type { Dictionary, FaqItem } from '../i18n/types';
import { resolvePlanPrice } from './currency';

export function isNoIndexPage(page: PageSlug): boolean {
  return (NO_INDEX_PAGES as readonly PageSlug[]).includes(page);
}

export function getRobotsDirective(page: PageSlug): string {
  return isNoIndexPage(page) ? 'noindex, nofollow' : 'index, follow';
}

export function resolveRuntimeOrigin(): string {
  if (SITE_CONFIG.seo.siteUrl) {
    return SITE_CONFIG.seo.siteUrl;
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}

export function buildAbsoluteUrl(origin: string, path: string): string {
  if (!origin) {
    return '';
  }
  const normalizedOrigin = origin.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedOrigin}${normalizedPath}`;
}

export interface StructuredDataInput {
  locale: Locale;
  page: PageSlug;
  dict: Dictionary;
  currency: CurrencyCode;
  origin: string;
  /** Pass the exact FAQ items rendered visibly on the current page. */
  visibleFaqItems?: FaqItem[];
}

export function buildStructuredData({
  locale,
  page,
  dict,
  currency,
  origin,
  visibleFaqItems,
}: StructuredDataInput): Record<string, unknown> {
  const pageSeo = dict.seo[page];
  const canonicalPath = buildLocalizedPath(locale, page);
  const canonicalUrl = buildAbsoluteUrl(origin, canonicalPath);
  const homeUrl = buildAbsoluteUrl(origin, buildLocalizedPath(locale, 'home'));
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
    organization.logo = buildAbsoluteUrl(origin, SITE_CONFIG.seo.defaultOgImagePath);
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
  if (page !== 'home') {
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

  // Accurate Service & Product offers matching SUBSCRIPTION_PLANS prices and currency.
  // No invented ratings, reviews, customer counts, certifications, or uptime claims.
  if (page === 'home' || page === 'plans') {
    const plansUrl = buildAbsoluteUrl(origin, buildLocalizedPath(locale, 'plans'));
    const offers = SUBSCRIPTION_PLANS.map((plan) => {
      const resolved = resolvePlanPrice(plan, currency);
      return {
        '@type': 'Offer',
        name: dict.plans.planDetails[plan.id].name,
        description: dict.plans.planDetails[plan.id].summary,
        price: String(resolved.amount),
        priceCurrency: resolved.currency,
        availability: 'https://schema.org/InStock',
        ...(plansUrl ? { url: plansUrl } : {}),
      };
    });

    graph.push({
      '@type': 'Service',
      name: `${SITE_CONFIG.brandName} IPTV Subscription Service`,
      serviceType: 'IPTV Subscription',
      description: pageSeo.description,
      provider: { '@id': orgId },
      inLanguage: SITE_CONFIG.localeMeta[locale].hreflang,
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceLocation: {
          '@type': 'Place',
          name: dict.footer.marketsServed,
        },
      },
      offers,
    });

    graph.push({
      '@type': 'Product',
      name: `${SITE_CONFIG.brandName} IPTV Subscription`,
      description: pageSeo.description,
      category: 'Digital Entertainment Subscription',
      brand: {
        '@type': 'Brand',
        name: SITE_CONFIG.brandName,
      },
      offers,
    });
  }

  if (page === 'devices' || page === 'how-it-works') {
    graph.push({
      '@type': 'Service',
      name:
        page === 'devices'
          ? `${SITE_CONFIG.brandName} — ${dict.seo.devices.breadcrumbLabel}`
          : `${SITE_CONFIG.brandName} — ${dict.seo['how-it-works'].breadcrumbLabel}`,
      serviceType: 'IPTV Subscription',
      description: pageSeo.description,
      provider: { '@id': orgId },
      inLanguage: SITE_CONFIG.localeMeta[locale].hreflang,
    });
  }

  // Only emit FAQPage when FAQ items are actually visible on this page.
  const faqList =
    visibleFaqItems ??
    (page === 'faq' ? dict.faqSection.items : []);

  if (faqList.length > 0 && (page === 'faq' || page === 'home' || page === 'how-it-works')) {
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
