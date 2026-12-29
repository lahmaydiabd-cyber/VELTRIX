import {
  CURRENCIES,
  getDefaultCurrencyForCountry,
  SITE_CONFIG,
  SUPPORTED_CURRENCIES,
  type CurrencyCode,
  type Locale,
  type SubscriptionPlanConfig,
} from '../config/site';

export interface CountryDetectionResult {
  countryCode: string | null;
  currency: CurrencyCode;
  source: 'ip_api' | 'fallback';
}

export interface ResolvedPlanPrice {
  amount: number;
  currency: CurrencyCode;
  /** True when the requested currency had no explicit fixed price and fell back to EUR. */
  isFallbackToEur: boolean;
  baseEurAmount: number;
}

const GEO_CACHE_KEY = 'veltrix_geo_country_v1';
const GEO_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

const DEFAULT_GEO_ENDPOINTS = [
  'https://ipwho.is/',
  'https://get.geojs.io/v1/ip/country.json',
] as const;

const EUR_INTL_LOCALES: Record<Locale, string> = {
  en: 'en-IE',
  fr: 'fr-FR',
  de: 'de-DE',
  es: 'es-ES',
  it: 'it-IT',
  sv: 'sv-SE',
};

export function isSupportedCurrency(value: unknown): value is CurrencyCode {
  return (
    typeof value === 'string' &&
    (SUPPORTED_CURRENCIES as readonly string[]).includes(value)
  );
}

/**
 * Resolves a plan's exact fixed country-based price without any exchange-rate conversion.
 * Falls back cleanly to the plan's original EUR price when no fixed price is configured
 * for the requested currency (e.g. CAD, AUD).
 */
export function resolvePlanPrice(
  plan: SubscriptionPlanConfig,
  requestedCurrency: CurrencyCode
): ResolvedPlanPrice {
  const baseEurAmount = plan.basePriceEur;
  const fixedAmount = plan.prices[requestedCurrency];

  if (
    typeof fixedAmount === 'number' &&
    Number.isFinite(fixedAmount) &&
    fixedAmount > 0
  ) {
    return {
      amount: fixedAmount,
      currency: requestedCurrency,
      isFallbackToEur: false,
      baseEurAmount,
    };
  }

  return {
    amount: baseEurAmount,
    currency: 'EUR',
    isFallbackToEur: requestedCurrency !== 'EUR',
    baseEurAmount,
  };
}

export function formatCurrencyAmount(
  amount: number,
  currency: CurrencyCode,
  displayLocale: Locale = 'en'
): string {
  const cfg = CURRENCIES[currency];
  const isWholeNumber = Math.abs(amount - Math.round(amount)) < 0.005;
  const intlLocale =
    currency === 'EUR' ? EUR_INTL_LOCALES[displayLocale] ?? 'en-IE' : cfg.formatLocale;

  try {
    return new Intl.NumberFormat(intlLocale, {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
      minimumFractionDigits: isWholeNumber ? 0 : 2,
      maximumFractionDigits: isWholeNumber ? 0 : 2,
    }).format(amount);
  } catch {
    if (currency === 'SEK') {
      const formatted = isWholeNumber
        ? String(Math.round(amount)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
        : amount.toFixed(2).replace('.', ',');
      return `${formatted}\u00a0${cfg.symbol}`;
    }
    const formatted = isWholeNumber ? String(Math.round(amount)) : amount.toFixed(2);
    return `${cfg.symbol}${formatted}`;
  }
}

export function formatPriceWithCode(
  amount: number,
  currency: CurrencyCode,
  displayLocale: Locale = 'en'
): string {
  return `${formatCurrencyAmount(amount, currency, displayLocale)} ${currency}`;
}

export function formatResolvedPlanPrice(
  plan: SubscriptionPlanConfig,
  requestedCurrency: CurrencyCode,
  displayLocale: Locale = 'en'
): {
  resolved: ResolvedPlanPrice;
  formatted: string;
  formattedWithCode: string;
  baseEurFormatted: string;
} {
  const resolved = resolvePlanPrice(plan, requestedCurrency);
  const formatted = formatCurrencyAmount(resolved.amount, resolved.currency, displayLocale);
  const formattedWithCode = `${formatted} ${resolved.currency}`;
  const baseEurFormatted = `${formatCurrencyAmount(resolved.baseEurAmount, 'EUR', displayLocale)} EUR`;

  return {
    resolved,
    formatted,
    formattedWithCode,
    baseEurFormatted,
  };
}

async function fetchJsonWithTimeout(url: string, timeoutMs: number): Promise<unknown> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: 'GET',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    globalThis.clearTimeout(timer);
  }
}

function normalizeCountryCode(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const code = raw.trim().toUpperCase();
  return /^[A-Z]{2}$/.test(code) ? code : null;
}

function extractCountryCodeFromPayload(payload: unknown): string | null {
  if (!payload || typeof payload !== 'object') return null;
  const data = payload as Record<string, unknown>;
  if ('success' in data && data.success === false) return null;
  return (
    normalizeCountryCode(data.country_code) ??
    normalizeCountryCode(data.countryCode) ??
    normalizeCountryCode(data.country)
  );
}

function readCachedGeo(): CountryDetectionResult | null {
  try {
    const raw = window.sessionStorage.getItem(GEO_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      ts?: number;
      countryCode?: string | null;
    };
    if (!parsed || typeof parsed.ts !== 'number') return null;
    if (Date.now() - parsed.ts > GEO_CACHE_TTL_MS) return null;
    const countryCode = normalizeCountryCode(parsed.countryCode);
    if (!countryCode) return null;
    return {
      countryCode,
      currency: getDefaultCurrencyForCountry(countryCode),
      source: 'ip_api',
    };
  } catch {
    return null;
  }
}

function writeCachedGeo(countryCode: string): void {
  try {
    window.sessionStorage.setItem(
      GEO_CACHE_KEY,
      JSON.stringify({ ts: Date.now(), countryCode })
    );
  } catch {
    // Ignore storage errors
  }
}

/**
 * Automatically detects the visitor's country via IP geolocation (never browser language alone).
 * Falls back cleanly to EUR if detection fails or is blocked.
 */
export async function detectVisitorCountry(): Promise<CountryDetectionResult> {
  if (typeof window === 'undefined') {
    return { countryCode: null, currency: 'EUR', source: 'fallback' };
  }

  const cached = readCachedGeo();
  if (cached) {
    return cached;
  }

  const customUrl = SITE_CONFIG.currency.countryDetectionUrl;
  const endpoints = customUrl ? [customUrl, ...DEFAULT_GEO_ENDPOINTS] : [...DEFAULT_GEO_ENDPOINTS];

  for (const url of endpoints) {
    try {
      const payload = await fetchJsonWithTimeout(url, 3500);
      const countryCode = extractCountryCodeFromPayload(payload);
      if (countryCode) {
        writeCachedGeo(countryCode);
        return {
          countryCode,
          currency: getDefaultCurrencyForCountry(countryCode),
          source: 'ip_api',
        };
      }
    } catch {
      // Try next endpoint, ultimately falling back to EUR
    }
  }

  return { countryCode: null, currency: 'EUR', source: 'fallback' };
}
