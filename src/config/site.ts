export type Locale = 'en' | 'fr' | 'de' | 'es' | 'it' | 'sv';

/**
 * Planned locales reserved for future expansion.
 * Add future codes here until every page, FAQ, legal notice, and SEO block
 * has been translated and verified.
 */
export type PlannedLocale = string;

export interface LocaleMetadata {
  code: Locale;
  nativeName: string;
  englishName: string;
  shortCode: string;
  hreflang: string;
  ogLocale: string;
  defaultCurrency: CurrencyCode;
}

export interface PlannedLocaleMetadata {
  code: PlannedLocale;
  nativeName: string;
  englishName: string;
  shortCode: string;
  hreflang: string;
  ogLocale: string;
  defaultCurrency: CurrencyCode;
  status: 'planned';
}

export type CurrencyCode = 'EUR' | 'GBP' | 'SEK' | 'USD' | 'CAD' | 'AUD';

/**
 * Currencies with explicitly configured fixed prices (no exchange-rate conversion).
 * CAD and AUD remain omitted until fixed local prices are explicitly configured.
 */
export const SUPPORTED_CURRENCIES: readonly CurrencyCode[] = [
  'EUR',
  'GBP',
  'SEK',
  'USD',
] as const;

/** Official Eurozone ISO 3166-1 alpha-2 country codes. */
export const EUROZONE_COUNTRY_CODES: ReadonlySet<string> = new Set([
  'AT', // Austria
  'BE', // Belgium
  'HR', // Croatia
  'CY', // Cyprus
  'EE', // Estonia
  'FI', // Finland
  'FR', // France
  'DE', // Germany
  'GR', // Greece
  'IE', // Ireland
  'IT', // Italy
  'LV', // Latvia
  'LT', // Lithuania
  'LU', // Luxembourg
  'MT', // Malta
  'NL', // Netherlands
  'PT', // Portugal
  'SK', // Slovakia
  'SI', // Slovenia
  'ES', // Spain
]);

/**
 * Maps an ISO 3166-1 alpha-2 visitor country code to its default display currency.
 * Eurozone and all other countries default to EUR.
 */
export function getDefaultCurrencyForCountry(
  countryCode: string | null | undefined
): CurrencyCode {
  if (!countryCode) return 'EUR';
  const code = countryCode.trim().toUpperCase();
  if (code === 'GB' || code === 'UK' || code === 'GG' || code === 'JE' || code === 'IM') {
    return 'GBP';
  }
  if (code === 'SE') return 'SEK';
  if (code === 'US') return 'USD';
  // Eurozone, CA, AU (until fixed local prices are configured), and all other countries default to EUR.
  if (EUROZONE_COUNTRY_CODES.has(code)) return 'EUR';
  return 'EUR';
}

export type PlanId = '1m' | '3m' | '6m' | '12m' | '24h';

export type PageSlug =
  | 'home'
  | 'plans'
  | 'order/device-player'
  | 'order/details'
  | 'order/payment'
  | 'order/confirmation'
  | 'devices'
  | 'how-it-works'
  | 'faq'
  | 'guides'
  | 'contact'
  | 'privacy'
  | 'terms';

export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'fr', 'de', 'es', 'it', 'sv'] as const;

export const PLANNED_LOCALES: Record<PlannedLocale, PlannedLocaleMetadata> = {};

export const PUBLIC_INDEXABLE_PAGES: readonly PageSlug[] = [
  'home',
  'plans',
  'devices',
  'how-it-works',
  'faq',
  'guides',
  'contact',
  'privacy',
  'terms',
] as const;

export const NO_INDEX_PAGES: readonly PageSlug[] = [
  'order/device-player',
  'order/details',
  'order/payment',
  'order/confirmation',
] as const;

export type DeviceOptionId =
  | 'samsung_tv'
  | 'lg_tv'
  | 'android_tv'
  | 'fire_stick'
  | 'apple_devices'
  | 'windows_mac'
  | 'other';

export type PaymentMethodId = 'paypal' | 'card' | 'crypto';

export const PAYMENT_METHOD_IDS: PaymentMethodId[] = ['paypal', 'card', 'crypto'];

export type PlayerOptionId =
  | 'ibo_player'
  | 'hot_player'
  | 'smart_iptv'
  | 'smartone_iptv'
  | 'set_iptv'
  | 'tivimate'
  | 'iptv_smarters_pro'
  | 'xciptv'
  | 'ott_navigator'
  | 'smarters_player_lite'
  | 'gse_smart_iptv'
  | 'iptvx'
  | 'vlc_media_player'
  | 'kodi'
  | 'other'
  | 'need_assistance';

export type PlayerAvailabilityQualifier =
  | 'where_compatible'
  | 'where_available'
  | 'store_varies';

export interface DevicePlayerOptionConfig {
  id: PlayerOptionId;
  qualifier?: PlayerAvailabilityQualifier;
}

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  formatLocale: string;
  markets: string[];
}

export interface SubscriptionPlanConfig {
  id: PlanId;
  months: number;
  recommended?: boolean;
  isTestPlan?: boolean;
  /** Immutable original price in EUR (default/fallback source of truth). */
  basePriceEur: number;
  /**
   * Explicit fixed regional prices by currency (no exchange-rate conversion).
   * Omit a currency key to fall back to the existing EUR price until explicitly configured.
   */
  prices: Partial<Record<CurrencyCode, number>> & { EUR: number };
}

export interface MarketConfig {
  id: string;
  dialCode: string;
  currency: CurrencyCode;
  names: Record<Locale, string>;
}

function readPublicEnv(key: string): string {
  try {
    const viteEnv = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env;
    if (viteEnv && typeof viteEnv[key] === 'string') {
      return viteEnv[key].trim();
    }
  } catch {
    // Running outside Vite bundle (e.g. Node build script)
  }
  try {
    const nodeProcess = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process;
    if (nodeProcess?.env && typeof nodeProcess.env[key] === 'string') {
      return nodeProcess.env[key].trim();
    }
  } catch {
    // Ignore when process is unavailable in browser
  }
  return '';
}

const PLACEHOLDER_HOST_PATTERNS: readonly RegExp[] = [
  /^(www\.)?example\.(com|org|net)$/i,
  /\.example$/i,
  /^your-final-domain(\..+)?$/i,
  /^(www\.)?yourdomain\.(com|net|org|tv)$/i,
  /^(www\.)?localhost$/i,
  /^127\.0\.0\.1$/,
];

export function normalizeSiteUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return '';
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return '';
    }
    if (PLACEHOLDER_HOST_PATTERNS.some((pattern) => pattern.test(parsed.hostname))) {
      return '';
    }
    return parsed.origin;
  } catch {
    return '';
  }
}

const configuredSiteUrl = normalizeSiteUrl(readPublicEnv('VITE_SITE_URL'));
const configuredSupportEmail = readPublicEnv('VITE_SUPPORT_EMAIL');
const configuredCountryDetectionUrl = readPublicEnv('VITE_COUNTRY_DETECTION_URL');

export const SITE_CONFIG = {
  brandName: 'VELTRIX',
  defaultLocale: 'en' as Locale,
  supportedLocales: [...SUPPORTED_LOCALES] as Locale[],
  localeMeta: {
    en: {
      code: 'en',
      nativeName: 'English',
      englishName: 'English',
      shortCode: 'EN',
      hreflang: 'en',
      ogLocale: 'en_US',
      defaultCurrency: 'EUR',
    },
    fr: {
      code: 'fr',
      nativeName: 'Français',
      englishName: 'French',
      shortCode: 'FR',
      hreflang: 'fr',
      ogLocale: 'fr_FR',
      defaultCurrency: 'EUR',
    },
    de: {
      code: 'de',
      nativeName: 'Deutsch',
      englishName: 'German',
      shortCode: 'DE',
      hreflang: 'de',
      ogLocale: 'de_DE',
      defaultCurrency: 'EUR',
    },
    es: {
      code: 'es',
      nativeName: 'Español',
      englishName: 'Spanish',
      shortCode: 'ES',
      hreflang: 'es',
      ogLocale: 'es_ES',
      defaultCurrency: 'EUR',
    },
    it: {
      code: 'it',
      nativeName: 'Italiano',
      englishName: 'Italian',
      shortCode: 'IT',
      hreflang: 'it',
      ogLocale: 'it_IT',
      defaultCurrency: 'EUR',
    },
    sv: {
      code: 'sv',
      nativeName: 'Svenska',
      englishName: 'Swedish',
      shortCode: 'SV',
      hreflang: 'sv',
      ogLocale: 'sv_SE',
      defaultCurrency: 'EUR',
    },
  } as Record<Locale, LocaleMetadata>,
  seo: {
    /**
     * Leave VITE_SITE_URL empty until the final public domain is purchased.
     * When set, canonical URLs, hreflang links, og:url, sitemap.xml, and robots.txt
     * all resolve automatically against this single origin.
     */
    siteUrl: configuredSiteUrl,
    isConfiguredDomain: Boolean(configuredSiteUrl),
    defaultOgImagePath: '/images/cinema-backdrop.jpg',
    noIndexPages: NO_INDEX_PAGES,
    publicIndexablePages: PUBLIC_INDEXABLE_PAGES,
  },
  whatsapp: {
    rawDigits: '447478065392',
    baseUrl: 'https://wa.me/447478065392',
  },
  contact: {
    supportEmail: configuredSupportEmail,
    businessHours: '09:00 – 22:00 CET / EST',
  },
  currency: {
    defaultCurrency: 'EUR' as CurrencyCode,
    supportedCurrencies: [...SUPPORTED_CURRENCIES] as CurrencyCode[],
    countryDetectionUrl: configuredCountryDetectionUrl,
  },
  assets: {
    heroVisual: '/images/cinema-backdrop.jpg',
    heroCinemaLounge: '/images/hero-cinema-lounge.jpg',
    cinemaBackdrop: '/images/cinema-backdrop.jpg',
    devicesLivingRoom: '/images/devices-living-room.jpg',
    multiDeviceEcosystem: '/images/hero-cinema-lounge.jpg',
    supportConciergeStudio: '/images/support-studio.jpg',
    moviePosterEclipse: '/images/movie-eclipse.jpg',
    moviePosterMidnight: '/images/movie-midnight.jpg',
    moviePosterVelvet: '/images/movie-velvet.jpg',
    moviePosterDetour: '/images/movie-detour.jpg',
    moviePosterPolar: '/images/movie-polar.jpg',
    seriesPosterChronicle: '/images/series-chronicle.jpg',
    seriesPosterAbyss: '/images/series-abyss.jpg',
    seriesPosterOrbital: '/images/series-orbital.jpg',
    seriesPosterCitadel: '/images/series-citadel.jpg',
    seriesPosterHarbor: '/images/series-harbor.jpg',
  },
} as const;

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  EUR: {
    code: 'EUR',
    symbol: '€',
    label: 'EUR (€)',
    formatLocale: 'en-IE',
    markets: ['FR', 'BE', 'CH', 'DE', 'AT', 'ES', 'IT', 'OTHER_EU'],
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    label: 'GBP (£)',
    formatLocale: 'en-GB',
    markets: ['UK'],
  },
  SEK: {
    code: 'SEK',
    symbol: 'kr',
    label: 'SEK (kr)',
    formatLocale: 'sv-SE',
    markets: ['SE'],
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'USD ($)',
    formatLocale: 'en-US',
    markets: ['US'],
  },
  CAD: {
    code: 'CAD',
    symbol: '$',
    label: 'CAD ($)',
    formatLocale: 'en-CA',
    markets: ['CA'],
  },
  AUD: {
    code: 'AUD',
    symbol: '$',
    label: 'AUD ($)',
    formatLocale: 'en-AU',
    markets: ['AU'],
  },
};

export const SUBSCRIPTION_PLANS: SubscriptionPlanConfig[] = [
  {
    id: '24h',
    months: 0,
    isTestPlan: true,
    basePriceEur: 3,
    prices: { EUR: 3, USD: 3, GBP: 3, SEK: 33.63 },
  },
  {
    id: '1m',
    months: 1,
    basePriceEur: 15,
    prices: { EUR: 15, USD: 15, GBP: 15, SEK: 168.13 },
  },
  {
    id: '3m',
    months: 3,
    basePriceEur: 35,
    prices: { EUR: 35, USD: 35, GBP: 35, SEK: 392.30 },
  },
  {
    id: '6m',
    months: 6,
    basePriceEur: 55,
    prices: { EUR: 55, USD: 55, GBP: 55, SEK: 616.47 },
  },
  {
    id: '12m',
    months: 12,
    recommended: true,
    basePriceEur: 89,
    prices: { EUR: 89, USD: 89, GBP: 89, SEK: 1000 },
  },
];

export const TARGET_MARKETS: MarketConfig[] = [
  {
    id: 'FR',
    dialCode: '+33',
    currency: 'EUR',
    names: {
      en: 'France',
      fr: 'France',
      de: 'Frankreich',
      es: 'Francia',
      it: 'Francia',
      sv: 'Frankrike',
    },
  },
  {
    id: 'BE',
    dialCode: '+32',
    currency: 'EUR',
    names: {
      en: 'Belgium',
      fr: 'Belgique',
      de: 'Belgien',
      es: 'Bélgica',
      it: 'Belgio',
      sv: 'Belgien',
    },
  },
  {
    id: 'CH',
    dialCode: '+41',
    currency: 'EUR',
    names: {
      en: 'Switzerland',
      fr: 'Suisse',
      de: 'Schweiz',
      es: 'Suiza',
      it: 'Svizzera',
      sv: 'Schweiz',
    },
  },
  {
    id: 'DE',
    dialCode: '+49',
    currency: 'EUR',
    names: {
      en: 'Germany',
      fr: 'Allemagne',
      de: 'Deutschland',
      es: 'Alemania',
      it: 'Germania',
      sv: 'Tyskland',
    },
  },
  {
    id: 'AT',
    dialCode: '+43',
    currency: 'EUR',
    names: {
      en: 'Austria',
      fr: 'Autriche',
      de: 'Österreich',
      es: 'Austria',
      it: 'Austria',
      sv: 'Österrike',
    },
  },
  {
    id: 'ES',
    dialCode: '+34',
    currency: 'EUR',
    names: {
      en: 'Spain',
      fr: 'Espagne',
      de: 'Spanien',
      es: 'España',
      it: 'Spagna',
      sv: 'Spanien',
    },
  },
  {
    id: 'IT',
    dialCode: '+39',
    currency: 'EUR',
    names: {
      en: 'Italy',
      fr: 'Italie',
      de: 'Italien',
      es: 'Italia',
      it: 'Italia',
      sv: 'Italien',
    },
  },
  {
    id: 'SE',
    dialCode: '+46',
    currency: 'SEK',
    names: {
      en: 'Sweden',
      fr: 'Suède',
      de: 'Schweden',
      es: 'Suecia',
      it: 'Svezia',
      sv: 'Sverige',
    },
  },
  {
    id: 'US',
    dialCode: '+1',
    currency: 'USD',
    names: {
      en: 'United States',
      fr: 'États-Unis',
      de: 'Vereinigte Staaten',
      es: 'Estados Unidos',
      it: 'Stati Uniti',
      sv: 'USA',
    },
  },
  {
    id: 'UK',
    dialCode: '+44',
    currency: 'GBP',
    names: {
      en: 'United Kingdom',
      fr: 'Royaume-Uni',
      de: 'Vereinigtes Königreich',
      es: 'Reino Unido',
      it: 'Regno Unito',
      sv: 'Storbritannien',
    },
  },
  {
    id: 'CA',
    dialCode: '+1',
    currency: 'EUR',
    names: {
      en: 'Canada',
      fr: 'Canada',
      de: 'Kanada',
      es: 'Canadá',
      it: 'Canada',
      sv: 'Kanada',
    },
  },
  {
    id: 'AU',
    dialCode: '+61',
    currency: 'EUR',
    names: {
      en: 'Australia',
      fr: 'Australie',
      de: 'Australien',
      es: 'Australia',
      it: 'Australia',
      sv: 'Australien',
    },
  },
  {
    id: 'OTHER',
    dialCode: '+',
    currency: 'EUR',
    names: {
      en: 'Other Country',
      fr: 'Autre pays',
      de: 'Anderes Land',
      es: 'Otro país',
      it: 'Altro paese',
      sv: 'Annat land',
    },
  },
];

export const DEVICE_OPTION_IDS: DeviceOptionId[] = [
  'samsung_tv',
  'lg_tv',
  'android_tv',
  'fire_stick',
  'apple_devices',
  'windows_mac',
  'other',
];

const SMART_TV_PLAYERS: DevicePlayerOptionConfig[] = [
  { id: 'ibo_player' },
  { id: 'hot_player' },
  { id: 'smart_iptv', qualifier: 'store_varies' },
  { id: 'smartone_iptv' },
  { id: 'set_iptv', qualifier: 'store_varies' },
  { id: 'other' },
];

const ANDROID_TV_PLAYERS: DevicePlayerOptionConfig[] = [
  { id: 'tivimate' },
  { id: 'iptv_smarters_pro' },
  { id: 'xciptv' },
  { id: 'ott_navigator' },
  { id: 'other' },
];

const FIRE_TV_PLAYERS: DevicePlayerOptionConfig[] = [
  { id: 'tivimate', qualifier: 'where_compatible' },
  { id: 'iptv_smarters_pro' },
  { id: 'hot_player', qualifier: 'where_available' },
  { id: 'other' },
];

const APPLE_PLAYERS: DevicePlayerOptionConfig[] = [
  { id: 'smarters_player_lite' },
  { id: 'gse_smart_iptv' },
  { id: 'iptvx', qualifier: 'where_available' },
  { id: 'other' },
];

const DESKTOP_PLAYERS: DevicePlayerOptionConfig[] = [
  { id: 'vlc_media_player' },
  { id: 'iptv_smarters_pro' },
  { id: 'kodi' },
  { id: 'other' },
];

const OTHER_DEVICE_PLAYERS: DevicePlayerOptionConfig[] = [{ id: 'other' }];

export const DEVICE_PLAYER_MAP: Record<DeviceOptionId, DevicePlayerOptionConfig[]> = {
  samsung_tv: SMART_TV_PLAYERS,
  lg_tv: SMART_TV_PLAYERS,
  android_tv: ANDROID_TV_PLAYERS,
  fire_stick: FIRE_TV_PLAYERS,
  apple_devices: APPLE_PLAYERS,
  windows_mac: DESKTOP_PLAYERS,
  other: OTHER_DEVICE_PLAYERS,
};

export function getPlayersForDevice(deviceId: DeviceOptionId | null): DevicePlayerOptionConfig[] {
  if (!deviceId) {
    return [];
  }
  return DEVICE_PLAYER_MAP[deviceId] ?? OTHER_DEVICE_PLAYERS;
}

export function formatPlanPrice(plan: SubscriptionPlanConfig, currency: CurrencyCode = 'EUR'): string {
  const explicitPrice = plan.prices[currency];
  if (typeof explicitPrice === 'number' && Number.isFinite(explicitPrice) && explicitPrice > 0) {
    const cfg = CURRENCIES[currency];
    if (currency === 'SEK') {
      const isWholeNumber = Math.abs(explicitPrice - Math.round(explicitPrice)) < 0.005;
      try {
        return new Intl.NumberFormat('sv-SE', {
          style: 'currency',
          currency: 'SEK',
          currencyDisplay: 'narrowSymbol',
          minimumFractionDigits: isWholeNumber ? 0 : 2,
          maximumFractionDigits: isWholeNumber ? 0 : 2,
        }).format(explicitPrice);
      } catch {
        const formatted = isWholeNumber
          ? String(Math.round(explicitPrice)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
          : explicitPrice.toFixed(2).replace('.', ',');
        return `${formatted} ${cfg.symbol}`;
      }
    }
    return `${cfg.symbol}${explicitPrice}`;
  }
  return `${CURRENCIES.EUR.symbol}${plan.basePriceEur}`;
}

export function buildLocalizedPath(locale: Locale, page: PageSlug): string {
  if (page === 'home') {
    return `/${locale}/`;
  }
  if (page === 'guides') {
    return `/${locale}/guides/`;
  }
  return `/${locale}/${page}`;
}

export function buildGuidePath(locale: Locale, slug: string): string {
  const cleanSlug = slug.replace(/^\/+|\/+$/g, '');
  return `/${locale}/guides/${cleanSlug}`;
}
