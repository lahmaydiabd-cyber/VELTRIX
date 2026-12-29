import { motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OrderProgressIndicator } from '../components/OrderProgressIndicator';
import {
  buildLocalizedPath,
  formatPlanPrice,
  SUBSCRIPTION_PLANS,
  TARGET_MARKETS,
  type CurrencyCode,
  type Locale,
  type PlanId,
} from '../config/site';
import type { Dictionary } from '../i18n';
import {
  getCountryDialCode,
  getSelectedPlayerDisplay,
  isValidOptionalEmail,
  isValidPhoneNumber,
  type OrderDraft,
} from '../utils/orderFormatting';

interface OrderDetailsPageProps {
  locale: Locale;
  dict: Dictionary;
  currency: CurrencyCode;
  onCurrencyChange: (next: CurrencyCode) => void;
  selectedPlanId: PlanId | null;
  draft: OrderDraft;
  onUpdateDraft: (updater: (prev: OrderDraft) => OrderDraft) => void;
}

export function OrderDetailsPage({
  locale,
  dict,
  currency,
  onCurrencyChange,
  selectedPlanId,
  draft,
  onUpdateDraft,
}: OrderDetailsPageProps) {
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

  const planCopy = dict.plans.planDetails[selectedPlan.id];
  const formattedPrice = formatPlanPrice(selectedPlan, currency);
  const deviceLabel = dict.orderForm.step1.devices[draft.deviceId];
  const playerLabel = getSelectedPlayerDisplay(draft, dict);

  const handleCountryChange = (countryId: string) => {
    const market = TARGET_MARKETS.find((m) => m.id === countryId);
    if (
      market &&
      (market.id === 'US' ||
        market.id === 'FR' ||
        market.id === 'DE' ||
        market.id === 'ES' ||
        market.id === 'BE' ||
        market.id === 'AT')
    ) {
      onCurrencyChange(market.currency);
    }

    onUpdateDraft((prev) => {
      const nextDial = market && market.dialCode !== '+' ? `${market.dialCode} ` : '';
      const shouldPrefill =
        !prev.whatsappNumber.trim() ||
        TARGET_MARKETS.some((m) => `${m.dialCode} ` === prev.whatsappNumber);
      return {
        ...prev,
        countryId,
        whatsappNumber: shouldPrefill ? nextDial : prev.whatsappNumber,
      };
    });
    setError(null);
  };

  const handleContinue = () => {
    const name = draft.fullName.trim();
    if (!name) {
      setError(dict.orderForm.validation.fullNameRequired);
      return;
    }
    if (name.length < 2) {
      setError(dict.orderForm.validation.fullNameMinLength);
      return;
    }
    if (!draft.countryId) {
      setError(dict.orderForm.validation.countryRequired);
      return;
    }
    if (!draft.whatsappNumber.trim()) {
      setError(dict.orderForm.validation.whatsappRequired);
      return;
    }
    if (!isValidPhoneNumber(draft.whatsappNumber)) {
      setError(dict.orderForm.validation.whatsappInvalid);
      return;
    }
    if (!isValidOptionalEmail(draft.email)) {
      setError(dict.orderForm.validation.emailInvalid);
      return;
    }

    setError(null);
    navigate(buildLocalizedPath(locale, 'order/payment'));
  };

  const dialHint = dict.orderForm.step3.whatsappHint.replace(
    '{dialCode}',
    draft.countryId ? getCountryDialCode(draft.countryId) : '+33 / +49 / +1'
  );

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 pb-20 sm:px-6">
      <Breadcrumbs locale={locale} page="order/details" dict={dict} />
      <OrderProgressIndicator locale={locale} dict={dict} currentStep={3} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl glass-surface-elevated p-6 sm:p-8 lg:p-10 shadow-2xl space-y-8"
      >
        {/* Selected Plan, Device, and Player Summary */}
        <div className="rounded-lg border border-[#F8FAFC]/10 bg-[#090916] p-5">
          <div className="flex items-center justify-between gap-4 border-b border-[#F8FAFC]/[0.07] pb-3">
            <h2 className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              {dict.orderForm.step3.summaryHeading}
            </h2>
            <Link
              to={buildLocalizedPath(locale, 'order/device-player')}
              className="text-xs font-medium text-[#B8C0D4] hover:text-[#F8FAFC] underline underline-offset-4"
            >
              {dict.orderForm.step4.editButton}
            </Link>
          </div>
          <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <dt className="text-xs text-[#8B93AB]">{dict.orderForm.step4.labels.subscription}</dt>
              <dd className="mt-0.5 text-sm font-semibold text-[#F8FAFC]">
                {planCopy.name} ·{' '}
                <span className="font-mono text-[#C084FC] tabular-nums">{formattedPrice}</span>
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.device}</dt>
              <dd className="mt-0.5 text-sm text-zinc-200">
                {deviceLabel}
                {draft.deviceModel.trim() ? ` (${draft.deviceModel.trim()})` : ''}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-zinc-400">{dict.orderForm.step4.labels.player}</dt>
              <dd className="mt-0.5 text-sm text-zinc-200">{playerLabel}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {dict.orderForm.step3.title}
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">{dict.orderForm.step3.subtitle}</p>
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="customer-name" className="block text-sm font-medium text-[#F8FAFC]/90">
              {dict.orderForm.step3.fullNameLabel} *
            </label>
            <input
              id="customer-name"
              type="text"
              autoComplete="name"
              maxLength={100}
              value={draft.fullName}
              onChange={(e) => {
                onUpdateDraft((prev) => ({ ...prev, fullName: e.target.value }));
                setError(null);
              }}
              placeholder={dict.orderForm.step3.fullNamePlaceholder}
              className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#080814] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#8B93AB] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
            />
          </div>

          <div>
            <label htmlFor="customer-country" className="block text-sm font-medium text-[#F8FAFC]/90">
              {dict.orderForm.step3.countryLabel} *
            </label>
            <select
              id="customer-country"
              value={draft.countryId}
              onChange={(e) => handleCountryChange(e.target.value)}
              className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#080814] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
            >
              <option value="">{dict.orderForm.step3.countryPlaceholder}</option>
              {TARGET_MARKETS.map((market) => (
                <option key={market.id} value={market.id}>
                  {market.names[locale]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="customer-whatsapp" className="block text-sm font-medium text-[#F8FAFC]/90">
              {dict.orderForm.step3.whatsappLabel} *
            </label>
            <input
              id="customer-whatsapp"
              type="tel"
              autoComplete="tel"
              maxLength={32}
              value={draft.whatsappNumber}
              onChange={(e) => {
                onUpdateDraft((prev) => ({ ...prev, whatsappNumber: e.target.value }));
                setError(null);
              }}
              placeholder={dict.orderForm.step3.whatsappPlaceholder}
              className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#080814] px-4 py-3 font-mono text-sm text-[#F8FAFC] placeholder:font-sans placeholder:text-[#8B93AB] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
            />
            <p className="mt-1.5 text-xs text-[#8B93AB]">{dialHint}</p>
          </div>

          <div>
            <label htmlFor="customer-email" className="block text-sm font-medium text-[#F8FAFC]/90">
              {dict.orderForm.step3.emailLabel}
            </label>
            <input
              id="customer-email"
              type="email"
              autoComplete="email"
              maxLength={120}
              value={draft.email}
              onChange={(e) => {
                onUpdateDraft((prev) => ({ ...prev, email: e.target.value }));
                setError(null);
              }}
              placeholder={dict.orderForm.step3.emailPlaceholder}
              className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#080814] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#8B93AB] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
            />
          </div>
        </div>

        <div className="flex items-start gap-3 rounded-lg border border-[#F8FAFC]/10 bg-[#090916] p-4 text-xs text-[#B8C0D4]">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
          <p className="leading-relaxed">{dict.orderForm.step3.securityNote}</p>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-[#F8FAFC]/[0.08] pt-6">
          <Link
            to={buildLocalizedPath(locale, 'order/device-player')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#F8FAFC]/15 bg-transparent px-5 py-2.5 text-sm font-medium text-[#B8C0D4] hover:border-[#8B5CF6]/55 hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.orderForm.step3.backButton}</span>
          </Link>

          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] hover:bg-[#8B5CF6] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
          >
            <span>{dict.orderForm.step3.nextButton}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
