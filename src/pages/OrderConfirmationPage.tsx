import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CurrencySelector } from '../components/CurrencySelector';
import { OrderProgressIndicator } from '../components/OrderProgressIndicator';
import { PaymentBrandLogos } from '../components/PaymentBrandLogos';
import {
  buildLocalizedPath,
  CURRENCIES,
  SUBSCRIPTION_PLANS,
  type CurrencyCode,
  type Locale,
  type PlanId,
} from '../config/site';
import type { Dictionary } from '../i18n';
import { pushDataLayerEvent } from '../utils/analytics';
import { formatResolvedPlanPrice } from '../utils/currency';
import {
  buildWhatsAppUrl,
  generateWhatsAppOrderMessage,
  getCountryName,
  getSelectedPaymentMethodDisplay,
  getSelectedPlayerDisplay,
  isValidOptionalEmail,
  isValidPhoneNumber,
  openExternalWhatsAppLink,
  type OrderDraft,
} from '../utils/orderFormatting';

interface OrderConfirmationPageProps {
  locale: Locale;
  dict: Dictionary;
  currency: CurrencyCode;
  onCurrencyChange: (next: CurrencyCode) => void;
  selectedPlanId: PlanId | null;
  draft: OrderDraft;
  onUpdateDraft: (updater: (prev: OrderDraft) => OrderDraft) => void;
}

export function OrderConfirmationPage({
  locale,
  dict,
  currency,
  onCurrencyChange,
  selectedPlanId,
  draft,
  onUpdateDraft,
}: OrderConfirmationPageProps) {
  const [error, setError] = useState<string | null>(null);
  const [whatsappOpenedUrl, setWhatsappOpenedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const selectedPlan = SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) ?? null;

  if (!selectedPlan) {
    return <Navigate to={buildLocalizedPath(locale, 'plans')} replace />;
  }

  const playerReady =
    draft.playerOptionId !== null &&
    (draft.playerOptionId !== 'other' || Boolean(draft.customPlayerName.trim()));

  if (!draft.deviceId || !playerReady) {
    return <Navigate to={buildLocalizedPath(locale, 'order/device-player')} replace />;
  }

  const customerReady =
    draft.fullName.trim().length >= 2 &&
    Boolean(draft.countryId) &&
    isValidPhoneNumber(draft.whatsappNumber) &&
    isValidOptionalEmail(draft.email);

  if (!customerReady) {
    return <Navigate to={buildLocalizedPath(locale, 'order/details')} replace />;
  }

  if (!draft.paymentMethod) {
    return <Navigate to={buildLocalizedPath(locale, 'order/payment')} replace />;
  }

  const planCopy = dict.plans.planDetails[selectedPlan.id];
  const {
    resolved: resolvedPrice,
    formattedWithCode: formattedPrice,
  } = formatResolvedPlanPrice(selectedPlan, currency, locale);
  const currencyMeta = CURRENCIES[resolvedPrice.currency];

  const handleWhatsAppSubmit = () => {
    setError(null);
    if (!draft.consentAccepted) {
      setError(dict.orderForm.validation.consentRequired);
      return;
    }

    const message = generateWhatsAppOrderMessage({
      draft,
      plan: selectedPlan,
      currency,
      dict,
    });
    const url = buildWhatsAppUrl(message);
    setWhatsappOpenedUrl(url);
    pushDataLayerEvent('generate_lead', {
      lead_type: 'order_request',
      plan_id: selectedPlan.id,
      value: resolvedPrice.amount,
      currency: resolvedPrice.currency,
      payment_type: draft.paymentMethod ?? undefined,
      device_id: draft.deviceId ?? undefined,
      player_id: draft.playerOptionId ?? undefined,
      country_id: draft.countryId,
      locale,
      source_page: 'order/confirmation',
    });
    openExternalWhatsAppLink(url);
  };

  const handleCopyMessage = async () => {
    const message = generateWhatsAppOrderMessage({
      draft,
      plan: selectedPlan,
      currency,
      dict,
    });
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be blocked in restricted frames
    }
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 pb-20 sm:px-6">
      <Breadcrumbs locale={locale} page="order/confirmation" dict={dict} />
      <OrderProgressIndicator locale={locale} dict={dict} currentStep={5} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl glass-surface-elevated p-6 sm:p-8 lg:p-10 shadow-2xl space-y-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {dict.orderForm.step4.title}
            </h1>
            <p className="mt-1 text-sm text-zinc-400">{dict.orderForm.step4.subtitle}</p>
          </div>
          <Link
            to={buildLocalizedPath(locale, 'order/payment')}
            className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-lg border border-white/15 px-3.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.06] hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{dict.orderForm.step4.editButton}</span>
          </Link>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Complete Final Order Summary */}
        <dl className="divide-y divide-white/[0.07] rounded-xl border border-white/10 bg-[#090916] px-5">
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.subscription}</dt>
            <dd className="text-sm font-semibold text-white">{planCopy.name}</dd>
          </div>
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.duration}</dt>
            <dd className="text-sm text-zinc-200">{planCopy.durationLabel}</dd>
          </div>
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.device}</dt>
            <dd className="text-sm text-zinc-200">
              {dict.orderForm.step1.devices[draft.deviceId]}
            </dd>
          </div>
          {draft.deviceModel.trim() && (
            <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.deviceModel}</dt>
              <dd className="text-sm text-zinc-200">{draft.deviceModel.trim()}</dd>
            </div>
          )}
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.player}</dt>
            <dd className="text-sm text-zinc-200">{getSelectedPlayerDisplay(draft, dict)}</dd>
          </div>
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.paymentMethod}</dt>
            <dd className="inline-flex items-center gap-2.5 text-sm font-medium text-[#C084FC]">
              <PaymentBrandLogos method={draft.paymentMethod} compact />
              <span>{getSelectedPaymentMethodDisplay(draft, dict)}</span>
            </dd>
          </div>
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.customerName}</dt>
            <dd className="text-sm text-zinc-200">{draft.fullName.trim()}</dd>
          </div>
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.country}</dt>
            <dd className="text-sm text-zinc-200">{getCountryName(draft.countryId, locale)}</dd>
          </div>
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.whatsapp}</dt>
            <dd className="font-mono text-sm text-zinc-200 tabular-nums">
              {draft.whatsappNumber.trim()}
            </dd>
          </div>
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.email}</dt>
            <dd className="text-sm text-zinc-200">
              {draft.email.trim() || dict.orderForm.step4.labels.notProvided}
            </dd>
          </div>
          <div className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.language}</dt>
            <dd className="text-sm text-zinc-200">{dict.languageNameNative}</dd>
          </div>
          <div className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.currency}</dt>
            <dd className="flex items-center gap-3">
              <span className="font-mono text-xs text-zinc-300">{currencyMeta.label}</span>
              <CurrencySelector
                id="confirmation-currency-select"
                currency={currency}
                onCurrencyChange={onCurrencyChange}
                label={dict.plans.currencyLabel}
                compact
              />
            </dd>
          </div>
          <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="text-sm font-medium text-zinc-200">
              {dict.orderForm.step4.labels.totalPrice}
            </dt>
            <dd className="sm:text-right">
              <span className="block font-mono text-xl font-bold text-[#C084FC] tabular-nums">
                {formattedPrice}
              </span>
            </dd>
          </div>
        </dl>

        {/* Privacy Consent Checkbox */}
        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-[#F8FAFC]/10 bg-[#090916] p-4 text-sm text-[#B8C0D4] hover:border-[#F8FAFC]/20 transition-colors">
          <input
            type="checkbox"
            checked={draft.consentAccepted}
            onChange={(e) => {
              onUpdateDraft((prev) => ({ ...prev, consentAccepted: e.target.checked }));
              setError(null);
            }}
            className="mt-1 h-4 w-4 shrink-0 rounded border-[#F8FAFC]/30 bg-[#05050C] accent-[#8B5CF6]"
          />
          <span className="leading-relaxed text-[#B8C0D4]">{dict.orderForm.step4.consentLabel}</span>
        </label>

        <p className="text-xs leading-relaxed text-[#8B93AB]">{dict.orderForm.step4.whatsappNote}</p>

        {/* Back and Continue to WhatsApp Buttons */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#F8FAFC]/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to={buildLocalizedPath(locale, 'order/payment')}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#F8FAFC]/15 px-5 py-2.5 text-sm font-medium text-[#B8C0D4] hover:border-[#8B5CF6]/55 hover:text-[#F8FAFC] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.orderForm.step3.backButton}</span>
          </Link>

          <button
            type="button"
            onClick={handleWhatsAppSubmit}
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-[#7C3AED] px-7 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] hover:bg-[#8B5CF6] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>{dict.orderForm.step4.submitButton}</span>
          </button>
        </div>

        {/* Manual-send reminder banner after clicking Continue to WhatsApp */}
        {whatsappOpenedUrl && (
          <div
            role="status"
            className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-5 text-sm text-amber-100 space-y-4"
          >
            <div className="space-y-1.5">
              <h2 className="font-display text-base font-semibold text-white">
                {dict.orderForm.step4.openedBannerTitle}
              </h2>
              <p className="text-zinc-200 leading-relaxed">{dict.orderForm.step4.openedBannerBody}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappOpenedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-xs font-semibold text-white hover:bg-white/25 transition-colors"
              >
                <span>{dict.orderForm.step4.openAgainButton}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopyMessage}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-zinc-100 hover:bg-white/10 transition-colors"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                ) : (
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {copied
                    ? dict.orderForm.step4.copiedButton
                    : dict.orderForm.step4.copyMessageButton}
                </span>
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </section>
  );
}
