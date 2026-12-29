import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordionSection } from '../components/FaqAccordionSection';
import { buildLocalizedPath, type Locale } from '../config/site';
import type { Dictionary } from '../i18n';

interface FaqPageProps {
  locale: Locale;
  dict: Dictionary;
}

export function FaqPage({ locale, dict }: FaqPageProps) {
  return (
    <>
      <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6">
        <Breadcrumbs locale={locale} page="faq" dict={dict} />
      </div>
      <FaqAccordionSection locale={locale} dict={dict} showAllLink={false} headingTag="h1" />
      <section className="border-t border-white/[0.06] bg-[#05050C] py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="font-display text-xl font-bold text-white">{dict.contactPage.title}</h2>
            <p className="mt-1 text-sm text-zinc-400">{dict.contactPage.directWhatsappBody}</p>
          </div>
          <Link
            to={buildLocalizedPath(locale, 'contact')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl brand-gradient-bg px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0"
          >
            <span>{dict.nav.contact}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
