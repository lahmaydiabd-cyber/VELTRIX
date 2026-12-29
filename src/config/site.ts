export type Locale = 'en' | 'fr' | 'de' | 'es';

export type CurrencyCode = 'EUR' | 'USD';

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
  | 'contact'
  | 'privacy'
  | 'terms';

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
  markets: string[];
}

export interface SubscriptionPlanConfig {
  id: PlanId;
  months: number;
  recommended?: boolean;
  isTestPlan?: boolean;
  prices: Record<CurrencyCode, number>;
}

export interface MarketConfig {
  id: string;
  dialCode: string;
  currency: CurrencyCode;
  names: Record<Locale, string>;
}

export const SITE_CONFIG = {
  brandName: 'VELTRIX',
  defaultLocale: 'en' as Locale,
  supportedLocales: ['en', 'fr', 'de', 'es'] as Locale[],
  localeMeta: {
    en: { code: 'en', nativeName: 'English', shortCode: 'EN', hreflang: 'en', defaultCurrency: 'EUR' as CurrencyCode },
    fr: { code: 'fr', nativeName: 'Français', shortCode: 'FR', hreflang: 'fr', defaultCurrency: 'EUR' as CurrencyCode },
    de: { code: 'de', nativeName: 'Deutsch', shortCode: 'DE', hreflang: 'de', defaultCurrency: 'EUR' as CurrencyCode },
    es: { code: 'es', nativeName: 'Español', shortCode: 'ES', hreflang: 'es', defaultCurrency: 'EUR' as CurrencyCode },
  },
  whatsapp: {
    rawDigits: '447478065392',
    baseUrl: 'https://wa.me/447478065392',
  },
  contact: {
    supportEmail: 'support@veltrix.tv',
    businessHours: '09:00 – 22:00 CET / EST',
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
    markets: ['FR', 'BE', 'CH', 'DE', 'AT', 'ES', 'UK', 'OTHER_EU'],
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'USD ($)',
    markets: ['US', 'CA'],
  },
};

export const SUBSCRIPTION_PLANS: SubscriptionPlanConfig[] = [
  {
    id: '24h',
    months: 0,
    isTestPlan: true,
    prices: { EUR: 3, USD: 3 },
  },
  {
    id: '1m',
    months: 1,
    prices: { EUR: 15, USD: 15 },
  },
  {
    id: '3m',
    months: 3,
    prices: { EUR: 35, USD: 35 },
  },
  {
    id: '6m',
    months: 6,
    prices: { EUR: 55, USD: 55 },
  },
  {
    id: '12m',
    months: 12,
    recommended: true,
    prices: { EUR: 89, USD: 89 },
  },
];

export const TARGET_MARKETS: MarketConfig[] = [
  {
    id: 'FR',
    dialCode: '+33',
    currency: 'EUR',
    names: { en: 'France', fr: 'France', de: 'Frankreich', es: 'Francia' },
  },
  {
    id: 'BE',
    dialCode: '+32',
    currency: 'EUR',
    names: { en: 'Belgium', fr: 'Belgique', de: 'Belgien', es: 'Bélgica' },
  },
  {
    id: 'CH',
    dialCode: '+41',
    currency: 'EUR',
    names: { en: 'Switzerland', fr: 'Suisse', de: 'Schweiz', es: 'Suiza' },
  },
  {
    id: 'DE',
    dialCode: '+49',
    currency: 'EUR',
    names: { en: 'Germany', fr: 'Allemagne', de: 'Deutschland', es: 'Alemania' },
  },
  {
    id: 'AT',
    dialCode: '+43',
    currency: 'EUR',
    names: { en: 'Austria', fr: 'Autriche', de: 'Österreich', es: 'Austria' },
  },
  {
    id: 'ES',
    dialCode: '+34',
    currency: 'EUR',
    names: { en: 'Spain', fr: 'Espagne', de: 'Spanien', es: 'España' },
  },
  {
    id: 'US',
    dialCode: '+1',
    currency: 'USD',
    names: { en: 'United States', fr: 'États-Unis', de: 'Vereinigte Staaten', es: 'Estados Unidos' },
  },
  {
    id: 'UK',
    dialCode: '+44',
    currency: 'EUR',
    names: { en: 'United Kingdom', fr: 'Royaume-Uni', de: 'Vereinigtes Königreich', es: 'Reino Unido' },
  },
  {
    id: 'CA',
    dialCode: '+1',
    currency: 'USD',
    names: { en: 'Canada', fr: 'Canada', de: 'Kanada', es: 'Canadá' },
  },
  {
    id: 'OTHER',
    dialCode: '+',
    currency: 'EUR',
    names: { en: 'Other Country', fr: 'Autre pays', de: 'Anderes Land', es: 'Otro país' },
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

export function formatPlanPrice(plan: SubscriptionPlanConfig, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  return `${cfg.symbol}${plan.prices[currency]}`;
}

export function buildLocalizedPath(locale: Locale, page: PageSlug): string {
  if (page === 'home') {
    return `/${locale}/`;
  }
  return `/${locale}/${page}`;
}
