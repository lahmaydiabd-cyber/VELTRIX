import { useEffect } from 'react';
import {
  buildLocalizedPath,
  SITE_CONFIG,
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
  type ArticleSeoInput,
} from '../utils/seo';

interface SeoHeadProps {
  locale: Locale;
  page: PageSlug;
  dict: Dictionary;
  /** Limit of FAQ items visibly rendered on this page (for accurate FAQPage JSON-LD). */
  visibleFaqCount?: number;
  /** Optional override for individual published guide articles. */
  article?: ArticleSeoInput;
  /** Optional explicit alternate paths map (used on Guides index/articles so unpublished locales never get hreflang). */
  alternatePaths?: Partial<Record<Locale, string>>;
  /** Optional robots directive override (e.g. noindex, follow on empty localized Guides index pages). */
  robotsOverride?: string;
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  const matches = document.head.querySelectorAll(`meta[${attrName}="${attrValue}"]`);
  let el = matches[0] as HTMLMetaElement | undefined;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  } else if (matches.length > 1) {
    for (let i = 1; i < matches.length; i += 1) {
      matches[i].remove();
    }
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
  const matches = document.head.querySelectorAll(selector);
  let el = matches[0] as HTMLLinkElement | undefined;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) {
      el.setAttribute('hreflang', hreflang);
    }
    document.head.appendChild(el);
  } else if (matches.length > 1) {
    for (let i = 1; i < matches.length; i += 1) {
      matches[i].remove();
    }
  }
  el.setAttribute('href', href);
}

function removeAllLinks(selector: string) {
  document.head.querySelectorAll(selector).forEach((node) => node.remove());
}

export function SeoHead({
  locale,
  page,
  dict,
  visibleFaqCount,
  article,
  alternatePaths,
  robotsOverride,
}: SeoHeadProps) {
  const pageSeo = dict.seo[page];

  useEffect(() => {
    const origin = resolveRuntimeOrigin();
    const canonicalPath = article ? article.canonicalPath : buildLocalizedPath(locale, page);
    const canonicalUrl = buildAbsoluteUrl(origin, canonicalPath);
    const ogImageUrl = buildAbsoluteUrl(origin, SITE_CONFIG.seo.defaultOgImagePath);
    const robots = robotsOverride ?? getRobotsDirective(page);
    const noIndex = robots.includes('noindex') || (!article && isNoIndexPage(page));

    const effectiveTitle = article ? article.title : pageSeo.title;
    const effectiveDescription = article ? article.description : pageSeo.description;
    const effectiveKeywords = article ? article.keywords : pageSeo.keywords;
    const effectiveAlternates = article ? article.alternatePaths : alternatePaths;

    document.documentElement.lang = SITE_CONFIG.localeMeta[locale].hreflang;
    document.title = effectiveTitle;

    upsertMeta('name', 'description', effectiveDescription);
    upsertMeta('name', 'keywords', effectiveKeywords);
    upsertMeta('name', 'robots', robots);

    upsertMeta('property', 'og:type', article ? 'article' : 'website');
    upsertMeta('property', 'og:title', effectiveTitle);
    upsertMeta('property', 'og:description', effectiveDescription);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMeta('property', 'og:locale', SITE_CONFIG.localeMeta[locale].ogLocale);

    removeAllMeta('property', 'article:published_time');
    removeAllMeta('property', 'article:modified_time');
    if (article) {
      upsertMeta('property', 'article:published_time', article.publishedAt);
      upsertMeta('property', 'article:modified_time', article.updatedAt);
    }

    removeAllMeta('property', 'og:locale:alternate');
    const altLocalesSource = effectiveAlternates
      ? SITE_CONFIG.supportedLocales.filter((loc) => Boolean(effectiveAlternates[loc]) && loc !== locale)
      : SITE_CONFIG.supportedLocales.filter((loc) => loc !== locale);
    for (const loc of altLocalesSource) {
      const altMeta = document.createElement('meta');
      altMeta.setAttribute('property', 'og:locale:alternate');
      altMeta.setAttribute('content', SITE_CONFIG.localeMeta[loc].ogLocale);
      document.head.appendChild(altMeta);
    }

    if (canonicalUrl && !noIndex) {
      upsertMeta('property', 'og:url', canonicalUrl);
    } else {
      removeAllMeta('property', 'og:url');
    }

    if (ogImageUrl) {
      upsertMeta('property', 'og:image', ogImageUrl);
      upsertMeta('property', 'og:image:alt', effectiveTitle);
    } else {
      removeAllMeta('property', 'og:image');
      removeAllMeta('property', 'og:image:alt');
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', effectiveTitle);
    upsertMeta('name', 'twitter:description', effectiveDescription);
    if (ogImageUrl) {
      upsertMeta('name', 'twitter:image', ogImageUrl);
      upsertMeta('name', 'twitter:image:alt', effectiveTitle);
    } else {
      removeAllMeta('name', 'twitter:image');
      removeAllMeta('name', 'twitter:image:alt');
    }

    // Canonical & hreflang links (skip on noindex pages or when no real domain is set;
    // when alternatePaths is provided, only emit published translations).
    removeAllLinks('link[rel="alternate"][hreflang]');
    if (canonicalUrl && !noIndex) {
      upsertLink('canonical', canonicalUrl);
      if (effectiveAlternates) {
        for (const loc of SITE_CONFIG.supportedLocales) {
          const altPath = effectiveAlternates[loc];
          if (!altPath) continue;
          const altUrl = buildAbsoluteUrl(origin, altPath);
          if (altUrl) {
            upsertLink('alternate', altUrl, SITE_CONFIG.localeMeta[loc].hreflang);
          }
        }
        const defaultPath = effectiveAlternates[SITE_CONFIG.defaultLocale];
        if (defaultPath) {
          const xDefaultUrl = buildAbsoluteUrl(origin, defaultPath);
          if (xDefaultUrl) {
            upsertLink('alternate', xDefaultUrl, 'x-default');
          }
        }
      } else {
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
      }
    } else {
      removeAllLinks('link[rel="canonical"]');
    }

    const visibleFaqItems = article
      ? article.visibleFaqItems
      : page === 'faq'
        ? dict.faqSection.items
        : visibleFaqCount && visibleFaqCount > 0
          ? dict.faqSection.items.slice(0, visibleFaqCount)
          : [];

    const jsonLd = buildStructuredData({
      locale,
      page,
      dict,
      origin,
      visibleFaqItems,
      article,
    });

    const existingScripts = document.head.querySelectorAll('script[data-veltrix-ld="true"]');
    let scriptEl = existingScripts[0] as HTMLScriptElement | undefined;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.type = 'application/ld+json';
      scriptEl.setAttribute('data-veltrix-ld', 'true');
      document.head.appendChild(scriptEl);
    } else if (existingScripts.length > 1) {
      for (let i = 1; i < existingScripts.length; i += 1) {
        existingScripts[i].remove();
      }
    }
    scriptEl.textContent = JSON.stringify(jsonLd);
  }, [locale, page, pageSeo, dict, visibleFaqCount, article, alternatePaths, robotsOverride]);

  return null;
}
