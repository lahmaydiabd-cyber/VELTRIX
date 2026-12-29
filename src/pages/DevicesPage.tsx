import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { DevicesShowcaseSection } from '../components/DevicesShowcaseSection';
import { buildLocalizedPath, type Locale } from '../config/site';
import type { Dictionary } from '../i18n';

interface DevicesPageProps {
  locale: Locale;
  dict: Dictionary;
}

export function DevicesPage({ locale, dict }: DevicesPageProps) {
  return (
    <>
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <Breadcrumbs locale={locale} page="devices" dict={dict} />
      </div>
      <DevicesShowcaseSection locale={locale} dict={dict} showCtaLink={false} extendedLayout headingTag="h1" />
      <section className="border-t border-[#F8FAFC]/[0.08] bg-[#05050C] py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">{dict.plans.title}</h2>
            <p className="mt-1 text-sm text-[#B8C0D4]">{dict.plans.oneTimePeriodNote}</p>
          </div>
          <Link
            to={buildLocalizedPath(locale, 'plans')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] hover:bg-[#8B5CF6] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{dict.hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
