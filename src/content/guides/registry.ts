import { buildGuidePath, SUPPORTED_LOCALES, type Locale } from '../../config/site';
import type {
  GuideCategory,
  GuideId,
  GuideRegistryEntry,
  ResolvedGuideSummary,
} from './types';

export const GUIDE_CATEGORIES: readonly GuideCategory[] = [
  'setup',
  'devices',
  'basics',
  'players',
  'troubleshooting',
  'plans',
] as const;

/**
 * Wave 1 published guides.
 * FR, DE, ES, IT, and SV entries remain intentionally omitted until full,
 * reviewed localized article modules exist under src/content/guides/{locale}/.
 */
export const GUIDE_REGISTRY: readonly GuideRegistryEntry[] = [
  {
    id: 'fire-tv-stick-setup',
    category: 'setup',
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
    relatedIds: ['compatible-devices-guide', 'samsung-smart-tv-setup', 'lg-smart-tv-setup'],
    translations: {
      en: {
        slug: 'iptv-setup-fire-tv-stick',
        title: 'How to Set Up IPTV on Amazon Fire TV Stick',
        seoTitle: 'How to Set Up IPTV on Fire TV Stick | VELTRIX Guide',
        description:
          'Step-by-step guide to preparing your Amazon Fire TV Stick, choosing a compatible IPTV player, and completing setup cleanly.',
        keywords:
          'IPTV for Firestick setup, set up IPTV on Fire TV Stick, Firestick IPTV player, IPTV Smarters Pro Firestick, TiviMate Fire TV',
        excerpt:
          'Prepare your Fire TV Stick, understand official Amazon Appstore vs. developer installation caveats, choose a compatible player, and fix common setup issues.',
        readingTimeMinutes: 7,
        breadcrumbLabel: 'Fire TV Stick IPTV Setup',
      },
    },
  },
  {
    id: 'samsung-smart-tv-setup',
    category: 'setup',
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
    relatedIds: ['lg-smart-tv-setup', 'compatible-devices-guide', 'fire-tv-stick-setup'],
    translations: {
      en: {
        slug: 'iptv-setup-samsung-smart-tv',
        title: 'How to Set Up IPTV on Samsung Smart TV (Tizen)',
        seoTitle: 'How to Set Up IPTV on Samsung Smart TV | VELTRIX',
        description:
          'Learn which IPTV player apps work on Samsung Tizen Smart TVs, how store availability varies, and how to configure your TV.',
        keywords:
          'IPTV Samsung Smart TV setup, Tizen IPTV player, IBO Player Samsung TV, SmartOne IPTV Samsung, Hot Player Samsung TV',
        excerpt:
          'A clear walkthrough of Samsung Tizen IPTV player compatibility, regional store differences, device identifiers, and playlist configuration.',
        readingTimeMinutes: 7,
        breadcrumbLabel: 'Samsung Smart TV IPTV Setup',
      },
    },
  },
  {
    id: 'lg-smart-tv-setup',
    category: 'setup',
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
    relatedIds: ['samsung-smart-tv-setup', 'compatible-devices-guide', 'fire-tv-stick-setup'],
    translations: {
      en: {
        slug: 'iptv-setup-lg-smart-tv',
        title: 'How to Set Up IPTV on LG Smart TV (webOS)',
        seoTitle: 'How to Set Up IPTV on LG Smart TV (webOS) | VELTRIX',
        description:
          'Practical guide to installing compatible IPTV players on LG webOS TVs, configuring playlists, and fixing common playback errors.',
        keywords:
          'IPTV LG Smart TV setup, webOS IPTV apps, Hot Player LG TV, Set IPTV LG webOS, SmartOne IPTV LG',
        excerpt:
          'Check LG webOS compatibility, locate supported player apps in the LG Content Store, understand third-party player activation, and troubleshoot playback.',
        readingTimeMinutes: 6,
        breadcrumbLabel: 'LG Smart TV IPTV Setup',
      },
    },
  },
  {
    id: 'compatible-devices-guide',
    category: 'devices',
    publishedAt: '2026-12-28',
    updatedAt: '2026-12-28',
    relatedIds: ['fire-tv-stick-setup', 'samsung-smart-tv-setup', 'lg-smart-tv-setup'],
    translations: {
      en: {
        slug: 'iptv-compatible-devices-guide',
        title: 'IPTV Compatible Devices: Full Overview',
        seoTitle: 'IPTV Compatible Devices: Full Overview | VELTRIX',
        description:
          'Compare Samsung and LG Smart TVs, Fire TV Stick, Android TV boxes, Apple devices, and computers for running IPTV player apps.',
        keywords:
          'IPTV compatible devices, best device for IPTV, Smart TV vs Firestick IPTV, Android TV IPTV box, Apple TV IPTV player',
        excerpt:
          'Compare every device family supported by VELTRIX—Smart TVs, streaming sticks, Android TV boxes, Apple devices, and computers—to pick the best fit.',
        readingTimeMinutes: 8,
        breadcrumbLabel: 'IPTV Compatible Devices',
      },
    },
  },
] as const;

export function getPublishedLocalesForGuide(entry: GuideRegistryEntry): Locale[] {
  return SUPPORTED_LOCALES.filter((loc) => Boolean(entry.translations[loc]));
}

export function getPublishedLocalesForGuidesIndex(): Locale[] {
  return SUPPORTED_LOCALES.filter((loc) =>
    GUIDE_REGISTRY.some((entry) => Boolean(entry.translations[loc]))
  );
}

export function getPublishedGuidesForLocale(locale: Locale): ResolvedGuideSummary[] {
  const results: ResolvedGuideSummary[] = [];
  for (const entry of GUIDE_REGISTRY) {
    const meta = entry.translations[locale];
    if (!meta) continue;
    results.push({
      id: entry.id,
      category: entry.category,
      publishedAt: entry.publishedAt,
      updatedAt: entry.updatedAt,
      relatedIds: entry.relatedIds,
      locale,
      meta,
      path: buildGuidePath(locale, meta.slug),
    });
  }
  return results;
}

export function getGuideById(id: GuideId): GuideRegistryEntry | undefined {
  return GUIDE_REGISTRY.find((entry) => entry.id === id);
}

export function getGuideBySlug(
  locale: Locale,
  slug: string
): ResolvedGuideSummary | undefined {
  const cleanSlug = slug.trim().toLowerCase();
  for (const entry of GUIDE_REGISTRY) {
    const meta = entry.translations[locale];
    if (meta && meta.slug.toLowerCase() === cleanSlug) {
      return {
        id: entry.id,
        category: entry.category,
        publishedAt: entry.publishedAt,
        updatedAt: entry.updatedAt,
        relatedIds: entry.relatedIds,
        locale,
        meta,
        path: buildGuidePath(locale, meta.slug),
      };
    }
  }
  return undefined;
}

export function getGuideAlternatePaths(
  entry: GuideRegistryEntry
): Partial<Record<Locale, string>> {
  const alternates: Partial<Record<Locale, string>> = {};
  for (const loc of SUPPORTED_LOCALES) {
    const meta = entry.translations[loc];
    if (meta) {
      alternates[loc] = buildGuidePath(loc, meta.slug);
    }
  }
  return alternates;
}

export function getGuidesIndexAlternatePaths(): Partial<Record<Locale, string>> {
  const alternates: Partial<Record<Locale, string>> = {};
  for (const loc of getPublishedLocalesForGuidesIndex()) {
    alternates[loc] = `/${loc}/guides/`;
  }
  return alternates;
}

export function getRelatedGuides(
  entry: GuideRegistryEntry,
  locale: Locale
): ResolvedGuideSummary[] {
  const results: ResolvedGuideSummary[] = [];
  for (const relatedId of entry.relatedIds) {
    const relatedEntry = getGuideById(relatedId);
    const meta = relatedEntry?.translations[locale];
    if (!relatedEntry || !meta) continue;
    results.push({
      id: relatedEntry.id,
      category: relatedEntry.category,
      publishedAt: relatedEntry.publishedAt,
      updatedAt: relatedEntry.updatedAt,
      relatedIds: relatedEntry.relatedIds,
      locale,
      meta,
      path: buildGuidePath(locale, meta.slug),
    });
  }
  return results;
}
