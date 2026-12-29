import type { Locale } from '../config/site';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import type { Dictionary } from './types';

const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  fr,
  de,
  es,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES.en;
}

export function isSupportedLocale(value: string | undefined): value is Locale {
  return value === 'en' || value === 'fr' || value === 'de' || value === 'es';
}

export type { Dictionary } from './types';
