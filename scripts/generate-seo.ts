import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import {
  buildLocalizedPath,
  normalizeSiteUrl,
  PUBLIC_INDEXABLE_PAGES,
  SITE_CONFIG,
  SUPPORTED_LOCALES,
  type Locale,
  type PageSlug,
} from '../src/config/site';
import { loadGuideContent } from '../src/content/guides/loader';
import {
  getGuideAlternatePaths,
  getGuidesIndexAlternatePaths,
  getPublishedGuidesForLocale,
  getPublishedLocalesForGuide,
  getPublishedLocalesForGuidesIndex,
  GUIDE_REGISTRY,
} from '../src/content/guides/registry';
import type { GuideArticleContent, ResolvedGuideSummary } from '../src/content/guides/types';
import { DICTIONARIES } from '../src/i18n';
import { buildAbsoluteUrl, buildStructuredData, getRobotsDirective } from '../src/utils/seo';

function loadBuildEnvFiles() {
  const cwd = process.cwd();
  const candidates = ['.env.production.local', '.env.production', '.env.local', '.env'];
  for (const filename of candidates) {
    const filePath = path.join(cwd, filename);
    if (fs.existsSync(filePath)) {
      dotenv.config({ path: filePath, override: false, quiet: true });
    }
  }
}

loadBuildEnvFiles();

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');
const rawSiteUrl = process.env.VITE_SITE_URL ?? '';
const siteUrl = normalizeSiteUrl(rawSiteUrl);
if (rawSiteUrl.trim() && !siteUrl) {
  console.warn(
    `[seo] Ignored invalid or placeholder VITE_SITE_URL value ("${rawSiteUrl.trim()}"). Leaving canonical/sitemap URLs unset.`
  );
}

function isValidAbsoluteHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function stripManagedSeoTags(template: string): string {
  let html = template;
  html = html.replace(/<link\s+[^>]*rel="canonical"[^>]*>\s*/gi, '');
  html = html.replace(/<link\s+[^>]*rel="alternate"[^>]*hreflang="[^"]*"[^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+[^>]*name="keywords"[^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+[^>]*property="og:type"[^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+[^>]*property="og:locale:alternate"[^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+[^>]*property="og:url"[^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+[^>]*property="og:image(:alt)?"[^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+[^>]*property="article:(published_time|modified_time)"[^>]*>\s*/gi, '');
  html = html.replace(/<meta\s+[^>]*name="twitter:image(:alt)?"[^>]*>\s*/gi, '');
  html = html.replace(/<script\s+[^>]*data-veltrix-ld="true"[^>]*>[\s\S]*?<\/script>\s*/gi, '');
  html = html.replace(/<noscript>[\s\S]*?<\/noscript>\s*/gi, '');
  return html;
}

function getVisibleFaqItems(locale: Locale, page: PageSlug) {
  const items = DICTIONARIES[locale].faqSection.items;
  if (page === 'faq') {
    return items;
  }
  if (page === 'home' || page === 'how-it-works') {
    return items.slice(0, 4);
  }
  return [];
}

function getHeadingText(locale: Locale, page: PageSlug): string {
  const dict = DICTIONARIES[locale];
  switch (page) {
    case 'home':
      return dict.hero.headline;
    case 'plans':
      return dict.plans.title;
    case 'devices':
      return dict.devicesSection.title;
    case 'how-it-works':
      return dict.howItWorksSection.title;
    case 'faq':
      return dict.faqSection.title;
    case 'guides':
      return dict.guidesPage.title;
    case 'contact':
      return dict.contactPage.title;
    case 'privacy':
      return dict.legal.privacy.title;
    case 'terms':
      return dict.legal.terms.title;
    default:
      return dict.seo[page].breadcrumbLabel;
  }
}

function buildPageNoscriptSummary(locale: Locale, page: PageSlug): string {
  const dict = DICTIONARIES[locale];
  const heading = getHeadingText(locale, page);
  const description = dict.seo[page].description;
  const links = PUBLIC_INDEXABLE_PAGES.map((targetPage) => {
    const href = buildLocalizedPath(locale, targetPage);
    const label = dict.seo[targetPage].breadcrumbLabel;
    return `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`;
  }).join('');

  const guideLinks =
    page === 'guides'
      ? getPublishedGuidesForLocale(locale)
          .map(
            (g) =>
              `<li><a href="${escapeHtml(g.path)}">${escapeHtml(g.meta.title)}</a> — ${escapeHtml(g.meta.excerpt)}</li>`
          )
          .join('')
      : '';

  return [
    '<noscript>',
    `  <main lang="${escapeHtml(locale)}">`,
    `    <h1>${escapeHtml(heading)}</h1>`,
    `    <p>${escapeHtml(description)}</p>`,
    guideLinks ? `    <section><ul>${guideLinks}</ul></section>` : '',
    `    <nav aria-label="${escapeHtml(dict.brand.name)}">`,
    `      <ul>${links}</ul>`,
    '    </nav>',
    '  </main>',
    '</noscript>',
  ]
    .filter(Boolean)
    .join('\n');
}

function buildArticleNoscriptSummary(
  summary: ResolvedGuideSummary,
  content: GuideArticleContent
): string {
  const dict = DICTIONARIES[summary.locale];
  const sectionBlocks = content.sections
    .map((sec) => {
      const paras = (sec.paragraphs ?? []).map((p) => `<p>${escapeHtml(p)}</p>`).join('');
      const bullets = sec.bullets?.length
        ? `<ul>${sec.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>`
        : '';
      const steps = sec.steps?.length
        ? `<ol>${sec.steps
            .map((s) => `<li><strong>${escapeHtml(s.title)}:</strong> ${escapeHtml(s.detail)}</li>`)
            .join('')}</ol>`
        : '';
      return `<section><h2>${escapeHtml(sec.heading)}</h2>${paras}${bullets}${steps}</section>`;
    })
    .join('\n      ');

  const faqBlock = content.faqs?.length
    ? `<section><h2>${escapeHtml(dict.guidesPage.faqHeading)}</h2>${content.faqs
        .map(
          (f) => `<h3>${escapeHtml(f.question)}</h3><p>${escapeHtml(f.answer)}</p>`
        )
        .join('')}</section>`
    : '';

  return [
    '<noscript>',
    `  <article lang="${escapeHtml(summary.locale)}">`,
    `    <h1>${escapeHtml(summary.meta.title)}</h1>`,
    `    <p>${escapeHtml(summary.meta.description)}</p>`,
    `      ${sectionBlocks}`,
    faqBlock ? `      ${faqBlock}` : '',
    `    <p><a href="${escapeHtml(buildLocalizedPath(summary.locale, 'guides'))}">${escapeHtml(dict.guidesPage.backToGuidesLabel)}</a></p>`,
    '  </article>',
    '</noscript>',
  ]
    .filter(Boolean)
    .join('\n');
}

function injectHeadAndRobots(
  template: string,
  params: {
    locale: Locale;
    title: string;
    description: string;
    keywords: string;
    robots: string;
    ogType: 'website' | 'article';
    canonicalPath: string;
    alternatePaths?: Partial<Record<Locale, string>>;
    publishedAt?: string;
    updatedAt?: string;
    structuredData: Record<string, unknown>;
    noscriptHtml: string;
  }
): string {
  const {
    locale,
    title,
    description,
    keywords,
    robots,
    ogType,
    canonicalPath,
    alternatePaths,
    publishedAt,
    updatedAt,
    structuredData,
    noscriptHtml,
  } = params;
  const localeMeta = SITE_CONFIG.localeMeta[locale];
  const noIndex = robots.includes('noindex');
  const canonicalUrl = buildAbsoluteUrl(siteUrl, canonicalPath);
  const ogImageUrl = buildAbsoluteUrl(siteUrl, SITE_CONFIG.seo.defaultOgImagePath);

  const altLocales = alternatePaths
    ? SUPPORTED_LOCALES.filter((loc) => Boolean(alternatePaths[loc]) && loc !== locale)
    : SUPPORTED_LOCALES.filter((loc) => loc !== locale);

  const headInjections: string[] = [
    `<meta property="og:type" content="${escapeHtml(ogType)}" />`,
    `<meta name="keywords" content="${escapeHtml(keywords)}" />`,
    ...altLocales.map(
      (altLocale) =>
        `<meta property="og:locale:alternate" content="${escapeHtml(SITE_CONFIG.localeMeta[altLocale].ogLocale)}" />`
    ),
  ];

  if (ogType === 'article' && publishedAt && updatedAt) {
    headInjections.push(`<meta property="article:published_time" content="${escapeHtml(publishedAt)}" />`);
    headInjections.push(`<meta property="article:modified_time" content="${escapeHtml(updatedAt)}" />`);
  }

  if (siteUrl && !noIndex && isValidAbsoluteHttpUrl(canonicalUrl)) {
    headInjections.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);

    const hreflangLocales = alternatePaths
      ? SUPPORTED_LOCALES.filter((loc) => Boolean(alternatePaths[loc]))
      : SUPPORTED_LOCALES;

    for (const altLocale of hreflangLocales) {
      const altPath = alternatePaths?.[altLocale];
      if (!altPath) continue;
      const altUrl = buildAbsoluteUrl(siteUrl, altPath);
      if (!isValidAbsoluteHttpUrl(altUrl)) continue;
      const hreflang = SITE_CONFIG.localeMeta[altLocale].hreflang;
      headInjections.push(
        `<link rel="alternate" hreflang="${escapeHtml(hreflang)}" href="${escapeHtml(altUrl)}" />`
      );
    }

    const defaultPath = alternatePaths?.[SITE_CONFIG.defaultLocale];
    if (defaultPath) {
      const defaultUrl = buildAbsoluteUrl(siteUrl, defaultPath);
      if (isValidAbsoluteHttpUrl(defaultUrl)) {
        headInjections.push(
          `<link rel="alternate" hreflang="x-default" href="${escapeHtml(defaultUrl)}" />`
        );
      }
    }

    headInjections.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);
    if (isValidAbsoluteHttpUrl(ogImageUrl)) {
      headInjections.push(`<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`);
      headInjections.push(`<meta property="og:image:alt" content="${escapeHtml(title)}" />`);
      headInjections.push(`<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`);
      headInjections.push(`<meta name="twitter:image:alt" content="${escapeHtml(title)}" />`);
    }
  }

  headInjections.push(
    `<script type="application/ld+json" data-veltrix-ld="true">${serializeJsonLd(structuredData)}</script>`
  );

  let html = stripManagedSeoTags(template);
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${escapeHtml(localeMeta.hreflang)}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeHtml(robots)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:locale" content="${escapeHtml(localeMeta.ogLocale)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );

  html = html.replace('</head>', `    ${headInjections.join('\n    ')}\n  </head>`);
  html = html.replace('</body>', `    ${noscriptHtml}\n  </body>`);
  return html;
}

function renderRouteHtml(template: string, locale: Locale, page: PageSlug): string {
  const dict = DICTIONARIES[locale];
  const pageSeo = dict.seo[page];

  const isEmptyGuidesIndex =
    page === 'guides' && getPublishedGuidesForLocale(locale).length === 0;
  const robots = isEmptyGuidesIndex ? 'noindex, follow' : getRobotsDirective(page);

  const alternatePaths: Partial<Record<Locale, string>> =
    page === 'guides'
      ? getGuidesIndexAlternatePaths()
      : Object.fromEntries(
          SUPPORTED_LOCALES.map((loc) => [loc, buildLocalizedPath(loc, page)])
        );

  const visibleFaqItems = getVisibleFaqItems(locale, page);
  const structuredData = buildStructuredData({
    locale,
    page,
    dict,
    origin: siteUrl,
    visibleFaqItems,
  });

  return injectHeadAndRobots(template, {
    locale,
    title: pageSeo.title,
    description: pageSeo.description,
    keywords: pageSeo.keywords,
    robots,
    ogType: 'website',
    canonicalPath: buildLocalizedPath(locale, page),
    alternatePaths,
    structuredData,
    noscriptHtml: buildPageNoscriptSummary(locale, page),
  });
}

function renderGuideArticleHtml(
  template: string,
  summary: ResolvedGuideSummary,
  content: GuideArticleContent,
  alternatePaths: Partial<Record<Locale, string>>
): string {
  const dict = DICTIONARIES[summary.locale];
  const articleSeo = {
    title: summary.meta.seoTitle,
    description: summary.meta.description,
    keywords: summary.meta.keywords,
    canonicalPath: summary.path,
    breadcrumbLabel: summary.meta.breadcrumbLabel,
    publishedAt: summary.publishedAt,
    updatedAt: summary.updatedAt,
    alternatePaths,
    visibleFaqItems: content.faqs ?? [],
  };

  const structuredData = buildStructuredData({
    locale: summary.locale,
    page: 'guides',
    dict,
    origin: siteUrl,
    article: articleSeo,
  });

  return injectHeadAndRobots(template, {
    locale: summary.locale,
    title: summary.meta.seoTitle,
    description: summary.meta.description,
    keywords: summary.meta.keywords,
    robots: 'index, follow',
    ogType: 'article',
    canonicalPath: summary.path,
    alternatePaths,
    publishedAt: summary.publishedAt,
    updatedAt: summary.updatedAt,
    structuredData,
    noscriptHtml: buildArticleNoscriptSummary(summary, content),
  });
}

function buildSitemapXml(origin: string): string {
  const lines: string[] = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];

  if (!origin) {
    lines.push(
      '  <!-- No final public domain is configured yet.',
      '       Set VITE_SITE_URL and rebuild to populate absolute URLs and hreflang alternates. -->',
      '</urlset>',
      ''
    );
    return lines.join('\n');
  }

  // Standard public pages (Guides index includes ONLY locales with at least 1 published guide).
  for (const page of PUBLIC_INDEXABLE_PAGES) {
    const locales =
      page === 'guides' ? getPublishedLocalesForGuidesIndex() : [...SUPPORTED_LOCALES];
    if (locales.length === 0) continue;

    const defaultIncluded = locales.includes(SITE_CONFIG.defaultLocale);
    const defaultUrl = defaultIncluded
      ? buildAbsoluteUrl(origin, buildLocalizedPath(SITE_CONFIG.defaultLocale, page))
      : '';

    for (const locale of locales) {
      const locUrl = buildAbsoluteUrl(origin, buildLocalizedPath(locale, page));
      lines.push('  <url>');
      lines.push(`    <loc>${escapeXml(locUrl)}</loc>`);
      for (const altLocale of locales) {
        const altUrl = buildAbsoluteUrl(origin, buildLocalizedPath(altLocale, page));
        const hreflang = SITE_CONFIG.localeMeta[altLocale].hreflang;
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(altUrl)}" />`
        );
      }
      if (defaultUrl) {
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(defaultUrl)}" />`
        );
      }
      lines.push('  </url>');
    }
  }

  // Published guide articles (hreflang emitted ONLY for published translations).
  for (const entry of GUIDE_REGISTRY) {
    const publishedLocales = getPublishedLocalesForGuide(entry);
    if (publishedLocales.length === 0) continue;
    const alternates = getGuideAlternatePaths(entry);
    const defaultPath = alternates[SITE_CONFIG.defaultLocale];
    const defaultUrl = defaultPath ? buildAbsoluteUrl(origin, defaultPath) : '';

    for (const locale of publishedLocales) {
      const pathForLoc = alternates[locale];
      if (!pathForLoc) continue;
      const locUrl = buildAbsoluteUrl(origin, pathForLoc);
      lines.push('  <url>');
      lines.push(`    <loc>${escapeXml(locUrl)}</loc>`);
      lines.push(`    <lastmod>${escapeXml(entry.updatedAt)}</lastmod>`);
      for (const altLocale of publishedLocales) {
        const altPath = alternates[altLocale];
        if (!altPath) continue;
        const altUrl = buildAbsoluteUrl(origin, altPath);
        const hreflang = SITE_CONFIG.localeMeta[altLocale].hreflang;
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(altUrl)}" />`
        );
      }
      if (defaultUrl) {
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(defaultUrl)}" />`
        );
      }
      lines.push('  </url>');
    }
  }

  lines.push('</urlset>', '');
  return lines.join('\n');
}

function buildRobotsTxt(origin: string): string {
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /*/order/', ''];
  if (origin) {
    lines.push(`Sitemap: ${origin}/sitemap.xml`, '');
  } else {
    lines.push(
      '# Uncomment and insert your final public domain once purchased (or set VITE_SITE_URL at build time):',
      '# Sitemap: https://YOUR-FINAL-DOMAIN/sitemap.xml',
      ''
    );
  }
  return lines.join('\n');
}

async function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing build template at ${TEMPLATE_PATH}. Run "vite build" first.`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  let pageCount = 0;
  let articleCount = 0;

  for (const locale of SUPPORTED_LOCALES) {
    for (const page of PUBLIC_INDEXABLE_PAGES) {
      const outputDir =
        page === 'home' ? path.join(DIST_DIR, locale) : path.join(DIST_DIR, locale, page);
      fs.mkdirSync(outputDir, { recursive: true });
      const html = renderRouteHtml(template, locale, page);
      fs.writeFileSync(path.join(outputDir, 'index.html'), html, 'utf8');
      pageCount += 1;
    }
  }

  for (const entry of GUIDE_REGISTRY) {
    const alternates = getGuideAlternatePaths(entry);
    for (const locale of getPublishedLocalesForGuide(entry)) {
      const meta = entry.translations[locale];
      if (!meta) continue;
      const content = await loadGuideContent(locale, entry.id);
      if (!content) continue;
      const summary: ResolvedGuideSummary = {
        id: entry.id,
        category: entry.category,
        publishedAt: entry.publishedAt,
        updatedAt: entry.updatedAt,
        relatedIds: entry.relatedIds,
        locale,
        meta,
        path: alternates[locale]!,
      };
      const outputDir = path.join(DIST_DIR, locale, 'guides', meta.slug);
      fs.mkdirSync(outputDir, { recursive: true });
      const html = renderGuideArticleHtml(template, summary, content, alternates);
      fs.writeFileSync(path.join(outputDir, 'index.html'), html, 'utf8');
      articleCount += 1;
    }
  }

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapXml(siteUrl), 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), buildRobotsTxt(siteUrl), 'utf8');

  console.log(
    `[seo] Generated ${pageCount} localized route HTML files + ${articleCount} published guide HTML files (${siteUrl ? `origin: ${siteUrl}` : 'no domain configured — relative/empty sitemap'}).`
  );
}

main().catch((err) => {
  console.error('[seo] Generation failed:', err);
  process.exit(1);
});
