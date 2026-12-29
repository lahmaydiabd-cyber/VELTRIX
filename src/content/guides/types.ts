import type { Locale, PageSlug } from '../../config/site';
import type { FaqItem } from '../../i18n/types';

export type GuideCategory =
  | 'setup'
  | 'devices'
  | 'basics'
  | 'players'
  | 'troubleshooting'
  | 'plans';

export type GuideId =
  | 'fire-tv-stick-setup'
  | 'samsung-smart-tv-setup'
  | 'lg-smart-tv-setup'
  | 'compatible-devices-guide';

export interface GuideStepItem {
  title: string;
  detail: string;
}

export interface GuideCallout {
  title: string;
  body: string;
  tone?: 'info' | 'warning';
}

export interface GuideTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: GuideStepItem[];
  callout?: GuideCallout;
  table?: GuideTable;
}

export type GuideInternalLink =
  | {
      type: 'page';
      page: PageSlug;
      label: string;
      description: string;
    }
  | {
      type: 'guide';
      guideId: GuideId;
      label: string;
      description: string;
    };

export interface GuideArticleContent {
  keyTakeaways: string[];
  sections: GuideSection[];
  faqs?: FaqItem[];
  internalLinks: GuideInternalLink[];
}

export interface GuideTranslationMeta {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  keywords: string;
  excerpt: string;
  readingTimeMinutes: number;
  breadcrumbLabel: string;
}

export interface GuideRegistryEntry {
  id: GuideId;
  category: GuideCategory;
  publishedAt: string; // ISO YYYY-MM-DD
  updatedAt: string; // ISO YYYY-MM-DD
  relatedIds: GuideId[];
  /**
   * Only populate locales that have a complete, reviewed article file.
   * Unpublished locales MUST stay omitted so hreflang and sitemaps never point to missing translations.
   */
  translations: Partial<Record<Locale, GuideTranslationMeta>>;
}

export interface ResolvedGuideSummary {
  id: GuideId;
  category: GuideCategory;
  publishedAt: string;
  updatedAt: string;
  relatedIds: GuideId[];
  locale: Locale;
  meta: GuideTranslationMeta;
  path: string;
}
