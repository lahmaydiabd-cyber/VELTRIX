import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordionSection } from '../components/FaqAccordionSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import type { Locale } from '../config/site';
import type { Dictionary } from '../i18n';

interface HowItWorksPageProps {
  locale: Locale;
  dict: Dictionary;
}

export function HowItWorksPage({ locale, dict }: HowItWorksPageProps) {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Breadcrumbs locale={locale} page="how-it-works" dict={dict} />
      </div>
      <HowItWorksSection locale={locale} dict={dict} showCta headingTag="h1" />
      <FaqAccordionSection locale={locale} dict={dict} limit={4} showAllLink />
    </>
  );
}
