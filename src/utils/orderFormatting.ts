import {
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

interface WhatsAppOrderLabels {
  heading: string;
  subscriptionHeading: string;
  plan: string;
  price: string;
  country: string;
  deviceHeading: string;
  deviceType: string;
  iptvPlayer: string;
  customerHeading: string;
  name: string;
  whatsapp: string;
  email: string;
  paymentMethod: string;
  statusHeading: string;
  statusValue: string;
}

const WHATSAPP_ORDER_LABELS: Record<Locale, WhatsAppOrderLabels> = {
  en: {
    heading: 'VELTRIX — New Order',
    subscriptionHeading: 'Subscription',
    plan: 'Plan',
    price: 'Price',
    country: 'Country',
    deviceHeading: 'Device',
    deviceType: 'Device',
    iptvPlayer: 'IPTV Player',
    customerHeading: 'Customer',
    name: 'Name',
    whatsapp: 'WhatsApp',
    email: 'Email',
    paymentMethod: 'Payment',
    statusHeading: 'Status',
    statusValue: 'Pending confirmation',
  },
  fr: {
    heading: 'VELTRIX — Nouvelle commande',
    subscriptionHeading: 'Abonnement',
    plan: 'Formule',
    price: 'Prix',
    country: 'Pays',
    deviceHeading: 'Appareil',
    deviceType: 'Appareil',
    iptvPlayer: 'Lecteur IPTV',
    customerHeading: 'Client',
    name: 'Nom',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    paymentMethod: 'Paiement',
    statusHeading: 'Statut',
    statusValue: 'En attente de confirmation',
  },
  de: {
    heading: 'VELTRIX — Neue Bestellung',
    subscriptionHeading: 'Abonnement',
    plan: 'Tarif',
    price: 'Preis',
    country: 'Land',
    deviceHeading: 'Gerät',
    deviceType: 'Gerätetyp',
    iptvPlayer: 'IPTV-Player',
    customerHeading: 'Kunde',
    name: 'Name',
    whatsapp: 'WhatsApp',
    email: 'E-Mail',
    paymentMethod: 'Zahlung',
    statusHeading: 'Status',
    statusValue: 'Wartet auf Bestätigung',
  },
  es: {
    heading: 'VELTRIX — Nuevo pedido',
    subscriptionHeading: 'Suscripción',
    plan: 'Plan',
    price: 'Precio',
    country: 'País',
    deviceHeading: 'Dispositivo',
    deviceType: 'Dispositivo',
    iptvPlayer: 'Reproductor IPTV',
    customerHeading: 'Cliente',
    name: 'Nombre',
    whatsapp: 'WhatsApp',
    email: 'Correo',
    paymentMethod: 'Pago',
    statusHeading: 'Estado',
    statusValue: 'Pendiente de confirmación',
  },
  it: {
    heading: 'VELTRIX — Nuovo ordine',
    subscriptionHeading: 'Abbonamento',
    plan: 'Piano',
    price: 'Prezzo',
    country: 'Paese',
    deviceHeading: 'Dispositivo',
    deviceType: 'Dispositivo',
    iptvPlayer: 'Lettore IPTV',
    customerHeading: 'Cliente',
    name: 'Nome',
    whatsapp: 'WhatsApp',
    email: 'Email',
    paymentMethod: 'Pagamento',
    statusHeading: 'Stato',
    statusValue: 'In attesa di conferma',
  },
  sv: {
    heading: 'VELTRIX — Ny beställning',
    subscriptionHeading: 'Abonnemang',
    plan: 'Paket',
    price: 'Pris',
    country: 'Land',
    deviceHeading: 'Enhet',
    deviceType: 'Enhetstyp',
    iptvPlayer: 'IPTV-spelare',
    customerHeading: 'Kund',
    name: 'Namn',
    whatsapp: 'WhatsApp',
    email: 'E-post',
    paymentMethod: 'Betalning',
    statusHeading: 'Status',
    statusValue: 'Väntar på bekräftelse',
  },
};

export function generateWhatsAppOrderMessage(params: {
  draft: OrderDraft;
  plan: SubscriptionPlanConfig;
  currency: CurrencyCode;
  dict: Dictionary;
}): string {
  const { draft, plan, currency, dict } = params;
  const labels = WHATSAPP_ORDER_LABELS[dict.locale] ?? WHATSAPP_ORDER_LABELS.en;

  const customerName = sanitizeField(draft.fullName);
  const countryName = getCountryName(draft.countryId, dict.locale);
  const planName = dict.plans.planDetails[plan.id].name;
  const { formatted: formattedPrice } = formatResolvedPlanPrice(
    plan,
    currency,
    dict.locale
  );
  const deviceLabel = draft.deviceId ? dict.orderForm.step1.devices[draft.deviceId] : '';
  const playerLabel = getSelectedPlayerDisplay(draft, dict);
  const paymentMethodLabel = getSelectedPaymentMethodDisplay(draft, dict);
  const whatsapp = sanitizeField(draft.whatsappNumber);
  const email = sanitizeField(draft.email);

  const lines: string[] = [
    `*${labels.heading}*`,
    '',
    `📦 *${labels.subscriptionHeading}*`,
    `*${labels.plan}:* ${planName}`,
    `*${labels.price}:* ${formattedPrice}`,
    `*${labels.country}:* ${countryName}`,
    '',
    `📺 *${labels.deviceHeading}*`,
    `*${labels.deviceType}:* ${deviceLabel}`,
    `*${labels.iptvPlayer}:* ${playerLabel}`,
    '',
    `👤 *${labels.customerHeading}*`,
    `*${labels.name}:* ${customerName}`,
    `*${labels.whatsapp}:* ${whatsapp}`,
  ];

  if (email) {
    lines.push(`*${labels.email}:* ${email}`);
  }

  if (paymentMethodLabel) {
    lines.push(`*${labels.paymentMethod}:* ${paymentMethodLabel}`);
  }

  lines.push('');
  lines.push(`📌 *${labels.statusHeading}:* ${labels.statusValue}`);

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
