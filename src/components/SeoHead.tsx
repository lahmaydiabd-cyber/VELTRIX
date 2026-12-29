import { useEffect } from 'react';
import {
  buildLocalizedPath,
  SITE_CONFIG,
  SUBSCRIPTION_PLANS,
  type CurrencyCode,
  type Locale,
  type PageSlug,
} from '../config/site';
import type { Dictionary } from '../i18n';

interface SeoHeadProps {
  locale: Locale;
  page: PageSlug;
  dict: Dictionary;
  currency: CurrencyCode;
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({ locale, page, dict, currency }: SeoHeadProps) {
  const pageSeo = dict.seo[page];

  useEffect(() => {
    const origin = window.location.origin;
    const canonicalPath = buildLocalizedPath(locale, page);
    const canonicalUrl = `${origin}${canonicalPath}`;

    document.documentElement.lang = locale;
    document.title = pageSeo.title;

    upsertMeta('name', 'description', pageSeo.description);
    upsertMeta('name', 'keywords', pageSeo.keywords);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', pageSeo.title);
    upsertMeta('property', 'og:description', pageSeo.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:locale', locale);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', pageSeo.title);
    upsertMeta('name', 'twitter:description', pageSeo.description);

    upsertLink('canonical', canonicalUrl);

    for (const loc of SITE_CONFIG.supportedLocales) {
      const altUrl = `${origin}${buildLocalizedPath(loc, page)}`;
      upsertLink('alternate', altUrl, SITE_CONFIG.localeMeta[loc].hreflang);
    }
    upsertLink('alternate', `${origin}${buildLocalizedPath(SITE_CONFIG.defaultLocale, page)}`, 'x-default');

    // Structured data JSON-LD
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: origin,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          availableLanguage: ['English', 'French', 'German', 'Spanish'],
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: dict.seo.home.breadcrumbLabel,
            item: `${origin}${buildLocalizedPath(locale, 'home')}`,
          },
          ...(page !== 'home'
            ? [
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: pageSeo.breadcrumbLabel,
                  item: canonicalUrl,
                },
              ]
            : []),
        ],
      },
    ];

    if (page === 'home' || page === 'plans') {
      graph.push({
        '@type': 'Product',
        name: `${SITE_CONFIG.brandName} IPTV Subscription`,
        description: pageSeo.description,
        brand: {
          '@type': 'Brand',
          name: SITE_CONFIG.brandName,
        },
        offers: SUBSCRIPTION_PLANS.map((plan) => ({
          '@type': 'Offer',
          name: dict.plans.planDetails[plan.id].name,
          price: String(plan.prices[currency]),
          priceCurrency: currency,
          availability: 'https://schema.org/InStock',
        })),
      });
    }

    if (page === 'faq' || page === 'home') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: dict.faqSection.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': graph,
    };

    let scriptEl = document.head.querySelector('script[data-veltrix-ld="true"]') as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-veltrix-ld', 'true');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [locale, page, pageSeo, dict, currency]);

  return null;
}
