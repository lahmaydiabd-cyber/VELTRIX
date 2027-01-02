import type {
  CurrencyCode,
  DeviceOptionId,
  Locale,
  PaymentMethodId,
  PlanId,
  PlayerOptionId,
} from '../config/site';

export type AnalyticsEventName =
  | 'select_item'
  | 'begin_checkout'
  | 'add_payment_info'
  | 'generate_lead'
  | 'whatsapp_click'
  | 'whatsapp_contact_submit';

export type WhatsAppLinkLocation =
  | 'support_section'
  | 'footer'
  | 'contact_page'
  | 'direct_whatsapp';

export type AnalyticsSourcePage =
  | 'home'
  | 'plans'
  | 'order/device-player'
  | 'order/payment'
  | 'order/confirmation'
  | 'contact';

export interface AnalyticsParams {
  plan_id?: PlanId;
  value?: number;
  currency?: CurrencyCode;
  device_id?: DeviceOptionId;
  player_id?: PlayerOptionId;
  payment_type?: PaymentMethodId;
  country_id?: string;
  locale?: Locale;
  link_location?: WhatsAppLinkLocation;
  lead_type?: 'order_request' | 'contact_inquiry';
  source_page?: AnalyticsSourcePage;
}

const ALLOWED_PARAM_KEYS: readonly (keyof AnalyticsParams)[] = [
  'plan_id',
  'value',
  'currency',
  'device_id',
  'player_id',
  'payment_type',
  'country_id',
  'locale',
  'link_location',
  'lead_type',
  'source_page',
] as const;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * Safely pushes a non-PII GA4 event payload onto window.dataLayer for GTM consumption.
 * Enforces an explicit allowlist so names, phone numbers, emails, and WhatsApp URLs
 * can never be transmitted, and swallows errors when analytics are blocked.
 */
export function pushDataLayerEvent(
  eventName: AnalyticsEventName,
  params: AnalyticsParams = {}
): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    const payload: Record<string, unknown> = { event: eventName };

    for (const key of ALLOWED_PARAM_KEYS) {
      const value = params[key];
      if (value === undefined || value === null) {
        continue;
      }
      if (typeof value === 'number' && !Number.isFinite(value)) {
        continue;
      }
      if (typeof value === 'string' && value.trim() === '') {
        continue;
      }
      payload[key] = value;
    }

    if (!Array.isArray(window.dataLayer)) {
      window.dataLayer = [];
    }

    window.dataLayer.push(payload);
  } catch {
    // Ignore errors when GTM/dataLayer is blocked or restricted in the browser context.
  }
}
