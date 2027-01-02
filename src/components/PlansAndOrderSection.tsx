import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { CurrencySource } from '../App';
import {
  buildLocalizedPath,
  SITE_CONFIG,
  SUBSCRIPTION_PLANS,
  type CurrencyCode,
  type Locale,
  type PlanId,
} from '../config/site';
import type { Dictionary } from '../i18n';
import {
  formatResolvedPlanPrice,
  resolvePlanPrice,
} from '../utils/currency';
import { pushDataLayerEvent } from '../utils/analytics';
import { CurrencySelector } from './CurrencySelector';
import { OrderProgressIndicator } from './OrderProgressIndicator';

interface PlansAndOrderSectionProps {
  locale: Locale;
  dict: Dictionary;
  currency: CurrencyCode;
  currencySource: CurrencySource;
  detectedCountryCode: string | null;
  onCurrencyChange: (next: CurrencyCode) => void;
  selectedPlanId: PlanId | null;
  onSelectPlan: (id: PlanId) => void;
  showProgressIndicator?: boolean;
  headingTag?: 'h1' | 'h2';
}

export function PlansAndOrderSection({
  locale,
  dict,
  currency,
  currencySource,
  detectedCountryCode,
  onCurrencyChange,
  selectedPlanId,
  onSelectPlan,
  showProgressIndicator = false,
  headingTag = 'h2',
}: PlansAndOrderSectionProps) {
  const HeadingTag = headingTag;
  const navigate = useNavigate();
  const hasFallbackToEur = SUBSCRIPTION_PLANS.some(
    (plan) => resolvePlanPrice(plan, currency).isFallbackToEur
  );
  const [backdropError, setBackdropError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const backdropY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-5%', '5%']
  );

  const handlePlanSelect = (id: PlanId) => {
    const plan = SUBSCRIPTION_PLANS.find((p) => p.id === id);
    if (plan) {
      const resolved = resolvePlanPrice(plan, currency);
      pushDataLayerEvent('select_item', {
        plan_id: id,
        value: resolved.amount,
        currency: resolved.currency,
        locale,
        source_page: showProgressIndicator ? 'plans' : 'home',
      });
    }
    onSelectPlan(id);
    navigate(buildLocalizedPath(locale, 'order/device-player'));
  };

  return (
    <section
      ref={sectionRef}
      id="plans-section"
      className="relative overflow-hidden border-b border-[#F8FAFC]/[0.08] bg-[#090916] py-20 sm:py-24"
    >
      {/* Subtle obsidian crystal & electric-violet backdrop with layered parallax */}
      {!backdropError && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.img
            src={SITE_CONFIG.assets.cinemaBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setBackdropError(true)}
            style={{ y: backdropY }}
            className="absolute -top-[8%] h-[116%] w-full object-cover object-center opacity-[0.22] will-change-transform"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_45%_at_50%_0%,rgba(124,58,237,0.14),transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#090916] via-[#090916]/82 to-[#090916]" />
        </div>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showProgressIndicator && (
          <OrderProgressIndicator locale={locale} dict={dict} currentStep={1} />
        )}

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              {dict.plans.kicker}
            </p>
            <HeadingTag className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {dict.plans.title}
            </HeadingTag>
            <p className="mt-3 text-base leading-relaxed text-[#B8C0D4]">{dict.plans.subtitle}</p>
          </div>

          {/* Independent Currency Selector (fixed country-based pricing) */}
          <div className="shrink-0 space-y-1.5 md:text-right">
            <CurrencySelector
              id="plans-currency-select"
              currency={currency}
              onCurrencyChange={onCurrencyChange}
              label={dict.plans.currencyLabel}
            />
            {currencySource === 'auto' && detectedCountryCode && (
              <p className="text-[11px] text-[#C084FC]">
                {dict.plans.autoDetectedHint.replace('{country}', detectedCountryCode)}
              </p>
            )}
            <p className="max-w-xs text-[11px] leading-snug text-[#8B93AB] md:ml-auto">
              {hasFallbackToEur
                ? dict.plans.rateFallbackNote
                : dict.plans.currencySourceNote}
            </p>
          </div>
        </div>

        {/* Five Subscription Plan Cards (24-Hour Test first, then 1M, 3M, 6M, 12M) */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SUBSCRIPTION_PLANS.map((plan, idx) => {
            const details = dict.plans.planDetails[plan.id];
            const isSelected = selectedPlanId === plan.id;
            const isTest = Boolean(plan.isTestPlan);
            const { resolved, formatted } = formatResolvedPlanPrice(
              plan,
              currency,
              locale
            );

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, delay: idx * 0.03, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => handlePlanSelect(plan.id)}
                className={`relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl p-5 transition-all duration-150 ${
                  isSelected
                    ? 'border border-[#8B5CF6] bg-[#121024] shadow-[0_0_32px_-12px_rgba(139,92,246,0.45)]'
                    : isTest
                      ? 'border border-[#C084FC]/45 bg-[#0E0D1C] hover:border-[#8B5CF6]/80 hover:shadow-[0_0_24px_-14px_rgba(192,132,252,0.4)]'
                      : plan.recommended
                        ? 'border border-[#8B5CF6]/60 bg-[#0E0D1C] shadow-[0_0_28px_-14px_rgba(124,58,237,0.42)] hover:border-[#8B5CF6]'
                        : 'border border-[#F8FAFC]/[0.09] bg-[#0F0F20] hover:border-[#8B5CF6]/35'
                }`}
              >
                {/* Minimal top electric-violet accent hairline for highlighted tiers */}
                {(plan.recommended || isSelected || isTest) && (
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] ${
                      isTest ? 'bg-[#C084FC]/80' : 'bg-[#8B5CF6]'
                    }`}
                  />
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={isTest ? 'font-medium text-[#C084FC]' : 'text-[#8B93AB]'}>
                      {isTest ? dict.plans.testPlanLabel : details.durationLabel}
                    </span>

                    {plan.recommended && (
                      <span className="font-semibold text-[#8B5CF6]">
                        {dict.plans.recommendedLabel}
                      </span>
                    )}

                    {isTest && (
                      <span className="rounded border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#C084FC] whitespace-nowrap shrink-0">
                        {dict.plans.testPlanBadge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold text-[#F8FAFC]">
                    {details.name}
                  </h3>

                  <div className="mt-4 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    <span
                      className={`font-mono font-semibold tracking-tight text-[#F8FAFC] tabular-nums whitespace-nowrap ${
                        formatted.length >= 8
                          ? 'text-2xl xl:text-[21px]'
                          : 'text-3xl xl:text-[28px]'
                      }`}
                    >
                      {formatted}
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[#C084FC]">
                      {resolved.currency}
                    </span>
                    {isTest && (
                      <span className="w-full text-xs font-medium text-[#B8C0D4]">
                        / {details.durationLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-[#8B93AB]">{dict.plans.oneTimePeriodNote}</p>

                  <p className="mt-4 text-sm leading-relaxed text-[#B8C0D4]">{details.summary}</p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#F8FAFC]/[0.08] pt-5">
                    {details.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-[#B8C0D4]">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            isTest || plan.recommended || isSelected
                              ? 'text-[#8B5CF6]'
                              : 'text-[#8B93AB]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlanSelect(plan.id);
                  }}
                  aria-pressed={isSelected}
                  className={`mt-8 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                    isSelected || plan.recommended
                      ? 'bg-[#7C3AED] text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] hover:bg-[#8B5CF6]'
                      : isTest
                        ? 'border border-[#8B5CF6]/55 bg-[#8B5CF6]/12 text-[#C084FC] hover:bg-[#7C3AED] hover:text-white'
                        : 'border border-[#F8FAFC]/15 bg-transparent text-[#F8FAFC] hover:border-[#8B5CF6]/60 hover:text-[#C084FC]'
                  }`}
                >
                  {isSelected && <Check className="h-4 w-4" aria-hidden="true" />}
                  <span>{isSelected ? dict.plans.selectedPlanCta : dict.plans.selectPlanCta}</span>
                </button>
              </motion.div>
            );
          })}
        </div>

        {dict.plans.relatedLinks && (
          <nav
            aria-label={dict.plans.kicker}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-[#F8FAFC]/[0.08] pt-6 text-xs text-[#B8C0D4]"
          >
            <Link
              to={buildLocalizedPath(locale, 'devices')}
              className="hover:text-[#C084FC] underline decoration-[#8B5CF6]/40 underline-offset-4 transition-colors"
            >
              {dict.plans.relatedLinks.devices}
            </Link>
            <Link
              to={buildLocalizedPath(locale, 'how-it-works')}
              className="hover:text-[#C084FC] underline decoration-[#8B5CF6]/40 underline-offset-4 transition-colors"
            >
              {dict.plans.relatedLinks.howItWorks}
            </Link>
            <Link
              to={buildLocalizedPath(locale, 'faq')}
              className="hover:text-[#C084FC] underline decoration-[#8B5CF6]/40 underline-offset-4 transition-colors"
            >
              {dict.plans.relatedLinks.faq}
            </Link>
          </nav>
        )}
      </div>
    </section>
  );
}
