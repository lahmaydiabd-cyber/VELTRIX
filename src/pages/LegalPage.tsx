import { Breadcrumbs } from '../components/Breadcrumbs';
import type { Locale } from '../config/site';
import type { Dictionary } from '../i18n';

interface LegalPageProps {
  locale: Locale;
  dict: Dictionary;
  type: 'privacy' | 'terms';
}

export function LegalPage({ locale, dict, type }: LegalPageProps) {
  const doc = type === 'privacy' ? dict.legal.privacy : dict.legal.terms;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 pb-20 sm:px-6">
      <Breadcrumbs locale={locale} page={type} dict={dict} />

      <header className="border-b border-[#F8FAFC]/[0.08] pb-8">
        <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">{doc.kicker}</p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
          {doc.title}
        </h1>
        <p className="mt-2 text-xs text-[#8B93AB]">{dict.legal.lastUpdated}</p>
        <p className="mt-4 text-base leading-relaxed text-[#B8C0D4]">{doc.intro}</p>
      </header>

      <div className="mt-10 space-y-8">
        {doc.sections.map((section) => (
          <section key={section.heading} className="space-y-3">
            <h2 className="font-display text-xl font-semibold text-white">{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-sm leading-relaxed text-zinc-300 sm:text-base">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
