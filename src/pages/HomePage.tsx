import { DevicesShowcaseSection } from '../components/DevicesShowcaseSection';
import { EntertainmentExperienceSection } from '../components/EntertainmentExperienceSection';
import { FaqAccordionSection } from '../components/FaqAccordionSection';
import { HeroSection } from '../components/HeroSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { MoviesSeriesShowcaseSection } from '../components/MoviesSeriesShowcaseSection';
import { PlansAndOrderSection } from '../components/PlansAndOrderSection';
import { SupportSection } from '../components/SupportSection';
import type { CurrencySource } from '../App';
import type { CurrencyCode, Locale, PlanId } from '../config/site';
import type { Dictionary } from '../i18n';

interface HomePageProps {
  locale: Locale;
  dict: Dictionary;
  currency: CurrencyCode;
  currencySource: CurrencySource;
  detectedCountryCode: string | null;
  onCurrencyChange: (next: CurrencyCode) => void;
  selectedPlanId: PlanId | null;
  onSelectPlan: (id: PlanId) => void;
}

export function HomePage({
  locale,
  dict,
  currency,
  currencySource,
  detectedCountryCode,
  onCurrencyChange,
  selectedPlanId,
  onSelectPlan,
}: HomePageProps) {
  const scrollToPlans = () => {
    document.getElementById('plans-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToShowcase = () => {
    document.getElementById('showcase-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <HeroSection
        locale={locale}
        dict={dict}
        onExplorePlansClick={scrollToPlans}
        onDiscoverMoreClick={scrollToShowcase}
      />
      <MoviesSeriesShowcaseSection dict={dict} />
      <EntertainmentExperienceSection dict={dict} />
      <PlansAndOrderSection
        locale={locale}
        dict={dict}
        currency={currency}
        currencySource={currencySource}
        detectedCountryCode={detectedCountryCode}
        onCurrencyChange={onCurrencyChange}
        selectedPlanId={selectedPlanId}
        onSelectPlan={onSelectPlan}
      />
      <DevicesShowcaseSection locale={locale} dict={dict} showCtaLink />
      <HowItWorksSection locale={locale} dict={dict} showCta />
      <SupportSection locale={locale} dict={dict} />
      <FaqAccordionSection locale={locale} dict={dict} limit={4} showAllLink />
    </>
  );
}
