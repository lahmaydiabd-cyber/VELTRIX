import { useEffect } from 'react';
import {
  buildLocalizedPath,
  SITE_CONFIG,
  type CurrencyCode,
  type Locale,
  type PageSlug,
} from '../config/site';
import type { Dictionary } from '../i18n';
import {
  buildAbsoluteUrl,
  buildStructuredData,
  getRobotsDirective,
  isNoIndexPage,
  resolveRuntimeOrigin,
} from '../utils/seo';

interface SeoHeadProps {
  locale: Locale;
  page: PageSlug;
  dict: Dictionary;
  currency: CurrencyCode;
  /** Limit of FAQ items visibly rendered on this page (for accurate FAQPage JSON-LD). */
  visibleFaqCount?: number;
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

function removeAllMeta(attrName: 'name' | 'property', attrValue: string) {
  document.head
    .querySelectorAll(`meta[${attrName}="${attrValue}"]`)
    .forEach((node) => node.remove());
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

function removeManagedAlternateLinks() {
  document.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
}

export function SeoHead({
  locale,
  page,
  dict,
  currency,
  visibleFaqCount,
}: SeoHeadProps) {
  const pageSeo = dict.seo[page];

  useEffect(() => {
    const origin = resolveRuntimeOrigin();
    const canonicalPath = buildLocalizedPath(locale, page);
    const canonicalUrl = buildAbsoluteUrl(origin, canonicalPath);
    const ogImageUrl = buildAbsoluteUrl(origin, SITE_CONFIG.seo.defaultOgImagePath);
    const noIndex = isNoIndexPage(page);

    document.documentElement.lang = locale;
    document.title = pageSeo.title;

    upsertMeta('name', 'description', pageSeo.description);
    upsertMeta('name', 'keywords', pageSeo.keywords);
    upsertMeta('name', 'robots', getRobotsDirective(page));

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', pageSeo.title);
    upsertMeta('property', 'og:description', pageSeo.description);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:locale', SITE_CONFIG.localeMeta[locale].ogLocale);

    removeAllMeta('property', 'og:locale:alternate');
    for (const loc of SITE_CONFIG.supportedLocales) {
      if (loc === locale) continue;
      const altMeta = document.createElement('meta');
      altMeta.setAttribute('property', 'og:locale:alternate');
      altMeta.setAttribute('content', SITE_CONFIG.localeMeta[loc].ogLocale);
      document.head.appendChild(altMeta);
    }

    if (canonicalUrl) {
      upsertMeta('property', 'og:url', canonicalUrl);
    }
    if (ogImageUrl) {
      upsertMeta('property', 'og:image', ogImageUrl);
      upsertMeta('property', 'og:image:alt', dict.hero.visualAlt);
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', pageSeo.title);
    upsertMeta('name', 'twitter:description', pageSeo.description);
    if (ogImageUrl) {
      upsertMeta('name', 'twitter:image', ogImageUrl);
      upsertMeta('name', 'twitter:image:alt', dict.hero.visualAlt);
    }

    // Canonical & hreflang links (skip hreflang on noindex transactional checkout pages)
    removeManagedAlternateLinks();
    if (canonicalUrl && !noIndex) {
      upsertLink('canonical', canonicalUrl);
      for (const loc of SITE_CONFIG.supportedLocales) {
        const altUrl = buildAbsoluteUrl(origin, buildLocalizedPath(loc, page));
        if (altUrl) {
          upsertLink('alternate', altUrl, SITE_CONFIG.localeMeta[loc].hreflang);
        }
      }
      const xDefaultUrl = buildAbsoluteUrl(
        origin,
        buildLocalizedPath(SITE_CONFIG.defaultLocale, page)
      );
      if (xDefaultUrl) {
        upsertLink('alternate', xDefaultUrl, 'x-default');
      }
    } else if (noIndex) {
      const existingCanonical = document.head.querySelector('link[rel="canonical"]');
      if (existingCanonical) {
        existingCanonical.remove();
      }
    }

    const visibleFaqItems =
      page === 'faq'
        ? dict.faqSection.items
        : visibleFaqCount && visibleFaqCount > 0
          ? dict.faqSection.items.slice(0, visibleFaqCount)
          : [];

    const jsonLd = buildStructuredData({
      locale,
      page,
      dict,
      currency,
      origin,
      visibleFaqItems,
    });

    let scriptEl = document.head.querySelector(
      'script[data-veltrix-ld="true"]'
    ) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-veltrix-ld', 'true');
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [locale, page, pageSeo, dict, currency, visibleFaqCount]);

  return null;
}
