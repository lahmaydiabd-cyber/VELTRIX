import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  ShieldCheck,
} from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OrderProgressIndicator } from '../components/OrderProgressIndicator';
import { PaymentBrandLogos } from '../components/PaymentBrandLogos';
import {
  buildLocalizedPath,
  PAYMENT_METHOD_IDS,
  SUBSCRIPTION_PLANS,
  type CurrencyCode,
  type Locale,
  type PaymentMethodId,
  type PlanId,
} from '../config/site';
import type { Dictionary } from '../i18n';
import { pushDataLayerEvent } from '../utils/analytics';
import { formatResolvedPlanPrice } from '../utils/currency';
import {
  getSelectedPlayerDisplay,
  isValidOptionalEmail,
  isValidPhoneNumber,
  type OrderDraft,
} from '../utils/orderFormatting';

interface OrderPaymentPageProps {
  locale: Locale;
  dict: Dictionary;
  currency: CurrencyCode;
  selectedPlanId: PlanId | null;
  draft: OrderDraft;
  onUpdateDraft: (updater: (prev: OrderDraft) => OrderDraft) => void;
}

export function OrderPaymentPage({
  locale,
  dict,
  currency,
  selectedPlanId,
  draft,
  onUpdateDraft,
}: OrderPaymentPageProps) {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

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

  const planCopy = dict.plans.planDetails[selectedPlan.id];
  const {
    resolved: resolvedPrice,
    formattedWithCode: formattedPrice,
  } = formatResolvedPlanPrice(selectedPlan, currency, locale);
  const deviceLabel = dict.orderForm.step1.devices[draft.deviceId];
  const playerLabel = getSelectedPlayerDisplay(draft, dict);

  const handleSelectMethod = (method: PaymentMethodId) => {
    onUpdateDraft((prev) => ({
      ...prev,
      paymentMethod: method,
    }));
    setError(null);
  };

  const handleContinue = () => {
    if (!draft.paymentMethod) {
      setError(dict.orderForm.validation.selectPaymentMethod);
      return;
    }

    setError(null);
    pushDataLayerEvent('add_payment_info', {
      plan_id: selectedPlan.id,
      value: resolvedPrice.amount,
      currency: resolvedPrice.currency,
      payment_type: draft.paymentMethod,
      locale,
      source_page: 'order/payment',
    });
    navigate(buildLocalizedPath(locale, 'order/confirmation'));
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 pb-20 sm:px-6">
      <Breadcrumbs locale={locale} page="order/payment" dict={dict} />
      <OrderProgressIndicator locale={locale} dict={dict} currentStep={4} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl glass-surface-elevated p-6 sm:p-8 lg:p-10 shadow-2xl space-y-8"
      >
        {/* Compact Order Summary */}
        <div className="rounded-lg border border-[#F8FAFC]/10 bg-[#090916] p-5">
          <div className="flex items-center justify-between gap-4 border-b border-[#F8FAFC]/[0.07] pb-3">
            <h2 className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              {dict.orderForm.payment.summaryHeading}
            </h2>
            <Link
              to={buildLocalizedPath(locale, 'order/details')}
              className="text-xs font-medium text-[#B8C0D4] hover:text-[#F8FAFC] underline underline-offset-4"
            >
              {dict.orderForm.step4.editButton}
            </Link>
          </div>
          <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[#8B93AB]">{dict.orderForm.step4.labels.subscription}</dt>
              <dd className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                {planCopy.name} ·{' '}
                <span className="font-mono text-[#C084FC] tabular-nums">{formattedPrice}</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#8B93AB]">{dict.orderForm.step4.labels.device}</dt>
              <dd className="mt-0.5 text-sm text-[#F8FAFC]/90 truncate">{deviceLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#8B93AB]">{dict.orderForm.step4.labels.player}</dt>
              <dd className="mt-0.5 text-sm text-[#F8FAFC]/90 truncate">{playerLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#8B93AB]">{dict.orderForm.step4.labels.customerName}</dt>
              <dd className="mt-0.5 text-sm text-[#F8FAFC]/90 truncate">{draft.fullName.trim()}</dd>
            </div>
          </dl>
        </div>

        {/* Heading */}
        <div>
          <h1 className="font-display text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
            {dict.orderForm.payment.title}
          </h1>
          <p className="mt-1.5 text-sm text-[#B8C0D4]">{dict.orderForm.payment.subtitle}</p>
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

        {/* Payment Method Options */}
        <div
          role="radiogroup"
          aria-label={dict.orderForm.payment.title}
          className="grid grid-cols-1 gap-4"
        >
          {PAYMENT_METHOD_IDS.map((methodId) => {
            const selected = draft.paymentMethod === methodId;
            const copy = dict.orderForm.payment.methods[methodId];

            return (
              <button
                key={methodId}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => handleSelectMethod(methodId)}
                className={`group flex w-full items-start gap-4 rounded-xl border p-5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] sm:items-center sm:p-6 ${
                  selected
                    ? 'border-[#8B5CF6] bg-[#8B5CF6]/10 text-[#F8FAFC]'
                    : 'border-[#F8FAFC]/10 bg-[#0F0F20] text-[#B8C0D4] hover:border-[#F8FAFC]/25 hover:text-[#F8FAFC]'
                }`}
              >
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="font-display text-base font-semibold text-[#F8FAFC] sm:text-lg">
                      {copy.label}
                    </span>
                    <PaymentBrandLogos method={methodId} />
                    {methodId !== 'card' && (
                      <span
                        className={`text-[11px] font-medium tracking-[0.04em] ${
                          selected ? 'text-[#C084FC]' : 'text-[#8B93AB]'
                        }`}
                      >
                        · {copy.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed text-[#B8C0D4]">{copy.description}</p>
                </div>

                <span
                  aria-hidden="true"
                  className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors sm:mt-0 ${
                    selected
                      ? 'border-[#8B5CF6] bg-[#7C3AED] text-white'
                      : 'border-[#F8FAFC]/25 bg-transparent group-hover:border-[#F8FAFC]/45'
                  }`}
                >
                  {selected && <Check className="h-3 w-3 stroke-[2.5]" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Security / No Automatic Payment Notice */}
        <div className="flex items-start gap-3 rounded-lg border border-[#8B5CF6]/25 bg-[#090916] p-4 text-xs text-[#B8C0D4]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
          <div className="space-y-1">
            <p className="font-semibold text-[#F8FAFC]">
              {dict.orderForm.payment.noPaymentNoticeTitle}
            </p>
            <p className="leading-relaxed text-[#B8C0D4]">
              {dict.orderForm.payment.noPaymentNoticeBody}
            </p>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-4 border-t border-[#F8FAFC]/[0.08] pt-6">
          <Link
            to={buildLocalizedPath(locale, 'order/details')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#F8FAFC]/15 bg-transparent px-5 py-2.5 text-sm font-medium text-[#B8C0D4] hover:border-[#8B5CF6]/55 hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.orderForm.payment.backButton}</span>
          </Link>

          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] hover:bg-[#8B5CF6] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
          >
            <span>{dict.orderForm.payment.nextButton}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
