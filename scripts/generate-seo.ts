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
import { DICTIONARIES } from '../src/i18n';
import { buildAbsoluteUrl, buildStructuredData, getRobotsDirective } from '../src/utils/seo';

dotenv.config({ quiet: true });

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');
const siteUrl = normalizeSiteUrl(process.env.VITE_SITE_URL ?? '');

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

function buildNoscriptSummary(locale: Locale, page: PageSlug): string {
  const dict = DICTIONARIES[locale];
  const heading = getHeadingText(locale, page);
  const description = dict.seo[page].description;
  const links = PUBLIC_INDEXABLE_PAGES.map((targetPage) => {
    const href = buildLocalizedPath(locale, targetPage);
    const label = dict.seo[targetPage].breadcrumbLabel;
    return `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`;
  }).join('');

  return [
    '<noscript>',
    `  <main lang="${escapeHtml(locale)}">`,
    `    <h1>${escapeHtml(heading)}</h1>`,
    `    <p>${escapeHtml(description)}</p>`,
    `    <nav aria-label="${escapeHtml(dict.brand.name)}">`,
    `      <ul>${links}</ul>`,
    '    </nav>',
    '  </main>',
    '</noscript>',
  ].join('\n');
}

function renderRouteHtml(template: string, locale: Locale, page: PageSlug): string {
  const dict = DICTIONARIES[locale];
  const pageSeo = dict.seo[page];
  const localeMeta = SITE_CONFIG.localeMeta[locale];
  const robots = getRobotsDirective(page);
  const canonicalPath = buildLocalizedPath(locale, page);
  const canonicalUrl = buildAbsoluteUrl(siteUrl, canonicalPath);
  const ogImageUrl = buildAbsoluteUrl(siteUrl, SITE_CONFIG.seo.defaultOgImagePath);
  const alternateOgLocales = SUPPORTED_LOCALES.filter((loc) => loc !== locale).map(
    (loc) => SITE_CONFIG.localeMeta[loc].ogLocale
  );

  const visibleFaqItems = getVisibleFaqItems(locale, page);
  const structuredData = buildStructuredData({
    locale,
    page,
    dict,
    currency: localeMeta.defaultCurrency,
    origin: siteUrl,
    visibleFaqItems,
  });

  const headInjections: string[] = [
    `<meta name="keywords" content="${escapeHtml(pageSeo.keywords)}" />`,
    ...alternateOgLocales.map(
      (altLocale) => `<meta property="og:locale:alternate" content="${escapeHtml(altLocale)}" />`
    ),
  ];

  if (siteUrl && canonicalUrl) {
    headInjections.push(`<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
    for (const altLocale of SUPPORTED_LOCALES) {
      const altUrl = buildAbsoluteUrl(siteUrl, buildLocalizedPath(altLocale, page));
      const hreflang = SITE_CONFIG.localeMeta[altLocale].hreflang;
      headInjections.push(
        `<link rel="alternate" hreflang="${escapeHtml(hreflang)}" href="${escapeHtml(altUrl)}" />`
      );
    }
    const defaultUrl = buildAbsoluteUrl(siteUrl, buildLocalizedPath(SITE_CONFIG.defaultLocale, page));
    headInjections.push(`<link rel="alternate" hreflang="x-default" href="${escapeHtml(defaultUrl)}" />`);
    headInjections.push(`<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);
    headInjections.push(`<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`);
    headInjections.push(`<meta property="og:image:alt" content="${escapeHtml(pageSeo.title)}" />`);
    headInjections.push(`<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`);
    headInjections.push(`<meta name="twitter:image:alt" content="${escapeHtml(pageSeo.title)}" />`);
  }

  headInjections.push(
    `<script type="application/ld+json" data-veltrix-ld="true">${serializeJsonLd(structuredData)}</script>`
  );

  let html = template;
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${escapeHtml(localeMeta.hreflang)}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(pageSeo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(pageSeo.description)}" />`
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
    `<meta property="og:title" content="${escapeHtml(pageSeo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(pageSeo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(pageSeo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(pageSeo.description)}" />`
  );

  html = html.replace('</head>', `    ${headInjections.join('\n    ')}\n  </head>`);
  html = html.replace('</body>', `    ${buildNoscriptSummary(locale, page)}\n  </body>`);
  return html;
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

  for (const page of PUBLIC_INDEXABLE_PAGES) {
    const defaultUrl = buildAbsoluteUrl(origin, buildLocalizedPath(SITE_CONFIG.defaultLocale, page));
    for (const locale of SUPPORTED_LOCALES) {
      const locUrl = buildAbsoluteUrl(origin, buildLocalizedPath(locale, page));
      lines.push('  <url>');
      lines.push(`    <loc>${escapeXml(locUrl)}</loc>`);
      for (const altLocale of SUPPORTED_LOCALES) {
        const altUrl = buildAbsoluteUrl(origin, buildLocalizedPath(altLocale, page));
        const hreflang = SITE_CONFIG.localeMeta[altLocale].hreflang;
        lines.push(
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(hreflang)}" href="${escapeXml(altUrl)}" />`
        );
      }
      lines.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(defaultUrl)}" />`
      );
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

function main() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing build template at ${TEMPLATE_PATH}. Run "vite build" first.`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  let generatedCount = 0;

  for (const locale of SUPPORTED_LOCALES) {
    for (const page of PUBLIC_INDEXABLE_PAGES) {
      const outputDir =
        page === 'home' ? path.join(DIST_DIR, locale) : path.join(DIST_DIR, locale, page);
      fs.mkdirSync(outputDir, { recursive: true });
      const html = renderRouteHtml(template, locale, page);
      fs.writeFileSync(path.join(outputDir, 'index.html'), html, 'utf8');
      generatedCount += 1;
    }
  }

  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), buildSitemapXml(siteUrl), 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), buildRobotsTxt(siteUrl), 'utf8');

  console.log(
    `[seo] Generated ${generatedCount} static localized route HTML files (${siteUrl ? `origin: ${siteUrl}` : 'no domain configured — relative/empty sitemap'}).`
  );
}

main();
