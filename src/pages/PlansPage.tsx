import { Breadcrumbs } from '../components/Breadcrumbs';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { PlansAndOrderSection } from '../components/PlansAndOrderSection';
import type { CurrencySource } from '../App';
import type { CurrencyCode, Locale, PlanId } from '../config/site';
import type { Dictionary } from '../i18n';

interface PlansPageProps {
  locale: Locale;
  dict: Dictionary;
  currency: CurrencyCode;
  currencySource: CurrencySource;
  detectedCountryCode: string | null;
  onCurrencyChange: (next: CurrencyCode) => void;
  selectedPlanId: PlanId | null;
  onSelectPlan: (id: PlanId) => void;
}

export function PlansPage({
  locale,
  dict,
  currency,
  currencySource,
  detectedCountryCode,
  onCurrencyChange,
  selectedPlanId,
  onSelectPlan,
}: PlansPageProps) {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Breadcrumbs locale={locale} page="plans" dict={dict} />
      </div>
      <PlansAndOrderSection
        locale={locale}
        dict={dict}
        currency={currency}
        currencySource={currencySource}
        detectedCountryCode={detectedCountryCode}
        onCurrencyChange={onCurrencyChange}
        selectedPlanId={selectedPlanId}
        onSelectPlan={onSelectPlan}
        showProgressIndicator
        headingTag="h1"
      />
      <HowItWorksSection locale={locale} dict={dict} showCta={false} />
    </>
  );
}
