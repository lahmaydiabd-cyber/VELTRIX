import {
  CURRENCIES,
  SITE_CONFIG,
  TARGET_MARKETS,
  type CurrencyCode,
  type DeviceOptionId,
  type Locale,
  type PaymentMethodId,
  type PlayerOptionId,
  type SubscriptionPlanConfig,
} from '../config/site';
import type { Dictionary } from '../i18n';
import { formatResolvedPlanPrice } from './currency';

export interface OrderDraft {
  deviceId: DeviceOptionId | null;
  deviceModel: string;
  playerMode: 'has_player' | 'need_assistance' | null;
  playerOptionId: PlayerOptionId | null;
  customPlayerName: string;
  fullName: string;
  countryId: string;
  whatsappNumber: string;
  email: string;
  paymentMethod: PaymentMethodId | null;
  consentAccepted: boolean;
}

export const INITIAL_ORDER_DRAFT: OrderDraft = {
  deviceId: null,
  deviceModel: '',
  playerMode: null,
  playerOptionId: null,
  customPlayerName: '',
  fullName: '',
  countryId: '',
  whatsappNumber: '',
  email: '',
  paymentMethod: null,
  consentAccepted: false,
};

export function sanitizeField(value: string): string {
  // Remove non-printable control characters and collapse excessive newlines/spaces
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim();
}

export function isValidPhoneNumber(phone: string): boolean {
  const cleaned = phone.trim();
  const digitsOnly = cleaned.replace(/\D/g, '');
  return digitsOnly.length >= 7 && digitsOnly.length <= 16 && /^[+\d\s().-]+$/.test(cleaned);
}

export function isValidOptionalEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function getCountryName(countryId: string, locale: Locale): string {
  const match = TARGET_MARKETS.find((m) => m.id === countryId);
  return match ? match.names[locale] : countryId;
}

export function getCountryDialCode(countryId: string): string {
  const match = TARGET_MARKETS.find((m) => m.id === countryId);
  return match ? match.dialCode : '+';
}

export function getSelectedPlayerDisplay(draft: OrderDraft, dict: Dictionary): string {
  if (!draft.playerOptionId) {
    return '';
  }
  if (draft.playerOptionId === 'other') {
    return sanitizeField(draft.customPlayerName);
  }
  return dict.orderForm.step2.options[draft.playerOptionId];
}

export function getSelectedPaymentMethodDisplay(draft: OrderDraft, dict: Dictionary): string {
  if (!draft.paymentMethod) {
    return '';
  }
  return dict.orderForm.payment.methods[draft.paymentMethod].label;
}

export function generateWhatsAppOrderMessage(params: {
  draft: OrderDraft;
  plan: SubscriptionPlanConfig;
  currency: CurrencyCode;
  dict: Dictionary;
}): string {
  const { draft, plan, currency, dict } = params;

  const customerName = sanitizeField(draft.fullName);
  const countryName = getCountryName(draft.countryId, dict.locale);
  const languageName = dict.languageNameEnglish;
  const planName = dict.plans.planDetails[plan.id].name;
  const planDuration = dict.plans.planDetails[plan.id].durationLabel;
  const { resolved, formattedWithCode } = formatResolvedPlanPrice(
    plan,
    currency,
    dict.locale
  );
  const currencyMeta = CURRENCIES[resolved.currency];
  const deviceLabel = draft.deviceId ? dict.orderForm.step1.devices[draft.deviceId] : '';
  const deviceModel = sanitizeField(draft.deviceModel);
  const playerLabel = getSelectedPlayerDisplay(draft, dict);
  const paymentMethodLabel = getSelectedPaymentMethodDisplay(draft, dict);
  const whatsapp = sanitizeField(draft.whatsappNumber);
  const email = sanitizeField(draft.email);

  const divider = '──────────────────';

  const lines: string[] = [
    '*VELTRIX — NEW ORDER NOTIFICATION*',
    divider,
    '',
    '📦 *SUBSCRIPTION DETAILS*',
    `• *Plan:* ${planName}`,
    `• *Price:* ${formattedWithCode}`,
    `• *Currency:* ${currencyMeta.label}`,
    `• *Country:* ${countryName}`,
    `• *Duration:* ${planDuration}`,
    '',
    '📺 *DEVICE INFORMATION*',
    `• *Device Type:* ${deviceLabel}`,
  ];

  if (deviceModel) {
    lines.push(`• *Device Model:* ${deviceModel}`);
  }

  lines.push(`• *IPTV Player:* ${playerLabel}`);
  lines.push('');
  lines.push('👤 *CUSTOMER INFORMATION*');
  lines.push(`• *Name:* ${customerName}`);
  lines.push(`• *WhatsApp:* ${whatsapp}`);

  if (email) {
    lines.push(`• *Email:* ${email}`);
  }

  lines.push(`• *Language:* ${languageName}`);

  if (paymentMethodLabel) {
    lines.push(`• *Payment Method:* ${paymentMethodLabel}`);
  }

  lines.push('');
  lines.push(divider);
  lines.push('📌 *ORDER STATUS*');
  lines.push('_New order request — awaiting confirmation._');
  lines.push('Please contact the customer to confirm payment and complete activation.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.whatsapp.baseUrl}?text=${encodeURIComponent(message)}`;
}

export function openExternalWhatsAppLink(url: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
