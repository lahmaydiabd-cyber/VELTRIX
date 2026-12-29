import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildLocalizedPath, type Locale } from '../config/site';
import type { Dictionary } from '../i18n';

interface HowItWorksSectionProps {
  locale: Locale;
  dict: Dictionary;
  showCta?: boolean;
  headingTag?: 'h1' | 'h2';
}

export function HowItWorksSection({
  locale,
  dict,
  showCta = true,
  headingTag = 'h2',
}: HowItWorksSectionProps) {
  const HeadingTag = headingTag;

  return (
    <section className="border-b border-[#F8FAFC]/[0.08] bg-[#090916]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              {dict.howItWorksSection.kicker}
            </p>
            <HeadingTag className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {dict.howItWorksSection.title}
            </HeadingTag>
            <p className="mt-3 text-base leading-relaxed text-[#B8C0D4]">
              {dict.howItWorksSection.subtitle}
            </p>
          </div>

          {showCta && (
            <Link
              to={buildLocalizedPath(locale, 'plans')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] transition-all duration-150 hover:bg-[#8B5CF6] whitespace-nowrap md:self-auto"
            >
              <span>{dict.howItWorksSection.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <ol className="mt-12 grid grid-cols-1 divide-y divide-[#F8FAFC]/[0.08] border-t border-[#F8FAFC]/[0.08] md:grid-cols-5 md:divide-x md:divide-y-0">
          {dict.howItWorksSection.steps.map((step) => (
            <li key={step.number} className="py-6 md:px-5 md:first:pl-0 md:last:pr-0">
              <span className="font-mono text-sm font-medium text-[#8B5CF6] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 font-sans text-base font-semibold text-[#F8FAFC]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B8C0D4]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
