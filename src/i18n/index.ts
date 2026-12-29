import { PLANNED_LOCALES, SUPPORTED_LOCALES, type Locale } from '../config/site';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { it } from './it';
import { sv } from './sv';
import type { Dictionary } from './types';

/**
 * Only complete, verified locales may be registered here.
 * Every page, FAQ, legal notice, and SEO meta block must be fully translated
 * and verified before adding a new locale to SUPPORTED_LOCALES.
 */
export const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  fr,
  de,
  es,
  it,
  sv,
};

export const PLANNED_LOCALE_CODES = Object.keys(PLANNED_LOCALES);

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}

export function isSupportedLocale(value: string | undefined): value is Locale {
  return typeof value === 'string' && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export type { Dictionary } from './types';
