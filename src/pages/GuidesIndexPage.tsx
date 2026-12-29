import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { buildLocalizedPath, type Locale } from '../config/site';
import { getPublishedGuidesForLocale, GUIDE_CATEGORIES } from '../content/guides/registry';
import type { GuideCategory } from '../content/guides/types';
import type { Dictionary } from '../i18n';

interface GuidesIndexPageProps {
  locale: Locale;
  dict: Dictionary;
}

export function GuidesIndexPage({ locale, dict }: GuidesIndexPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | GuideCategory>('all');
  const publishedGuides = useMemo(() => getPublishedGuidesForLocale(locale), [locale]);

  const availableCategories = useMemo(
    () =>
      GUIDE_CATEGORIES.filter((cat) => publishedGuides.some((guide) => guide.category === cat)),
    [publishedGuides]
  );

  const filteredGuides = useMemo(() => {
    if (selectedCategory === 'all') {
      return publishedGuides;
    }
    return publishedGuides.filter((guide) => guide.category === selectedCategory);
  }, [publishedGuides, selectedCategory]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumbs locale={locale} page="guides" dict={dict} />

      <header className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-[#8B5CF6]">
          {dict.guidesPage.kicker}
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
          {dict.guidesPage.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#B8C0D4] sm:text-lg">
          {dict.guidesPage.subtitle}
        </p>
      </header>

      {publishedGuides.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#F8FAFC]/10 bg-[#0F0F20] p-8 sm:p-10">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#8B5CF6]/30 bg-[#8B5CF6]/10 text-[#C084FC]">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-5 font-display text-2xl font-semibold text-[#F8FAFC]">
            {dict.guidesPage.emptyTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B8C0D4] sm:text-base">
            {dict.guidesPage.emptyBody}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/en/guides/"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] transition-colors hover:bg-[#8B5CF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
            >
              <span>{dict.guidesPage.englishAvailableLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to={buildLocalizedPath(locale, 'devices')}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#F8FAFC]/14 bg-[#131328] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/50"
            >
              {dict.nav.devices}
            </Link>
            <Link
              to={buildLocalizedPath(locale, 'how-it-works')}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#F8FAFC]/14 bg-[#131328] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/50"
            >
              {dict.nav.howItWorks}
            </Link>
            <Link
              to={buildLocalizedPath(locale, 'faq')}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#F8FAFC]/14 bg-[#131328] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/50"
            >
              {dict.nav.faq}
            </Link>
          </div>
        </div>
      ) : (
        <>
          {availableCategories.length > 1 && (
            <div
              role="tablist"
              aria-label={dict.guidesPage.kicker}
              className="mt-10 flex flex-wrap gap-2 border-b border-[#F8FAFC]/[0.08] pb-4"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'all'}
                onClick={() => setSelectedCategory('all')}
                className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                  selectedCategory === 'all'
                    ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/15 text-[#F8FAFC]'
                    : 'border-[#F8FAFC]/10 bg-[#0F0F20] text-[#B8C0D4] hover:border-[#8B5CF6]/40 hover:text-[#F8FAFC]'
                }`}
              >
                {dict.guidesPage.allCategoriesLabel} ({publishedGuides.length})
              </button>
              {availableCategories.map((cat) => {
                const active = selectedCategory === cat;
                const count = publishedGuides.filter((g) => g.category === cat).length;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`min-h-[40px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                      active
                        ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/15 text-[#F8FAFC]'
                        : 'border-[#F8FAFC]/10 bg-[#0F0F20] text-[#B8C0D4] hover:border-[#8B5CF6]/40 hover:text-[#F8FAFC]'
                    }`}
                  >
                    {dict.guidesPage.categories[cat]} ({count})
                  </button>
                );
              })}
            </div>
          )}

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredGuides.map((guide) => (
              <article
                key={guide.id}
                className="group flex h-full flex-col justify-between rounded-2xl border border-[#F8FAFC]/10 bg-[#0F0F20] p-6 transition-colors duration-200 hover:border-[#8B5CF6]/50 sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#8B93AB]">
                    <span className="font-semibold uppercase tracking-wider text-[#C084FC]">
                      {dict.guidesPage.categories[guide.category]}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {guide.meta.readingTimeMinutes} {dict.guidesPage.minReadSuffix}
                    </span>
                    <span className="inline-flex items-center gap-1.5 tabular-nums">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {dict.guidesPage.updatedLabel}: {guide.updatedAt}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-[#F8FAFC] sm:text-2xl">
                    <Link
                      to={guide.path}
                      className="transition-colors hover:text-[#C084FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
                    >
                      {guide.meta.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-[#B8C0D4]">
                    {guide.meta.excerpt}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#F8FAFC]/[0.08] pt-4">
                  <Link
                    to={guide.path}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#C084FC] transition-colors hover:text-[#F8FAFC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
                  >
                    <span>{dict.guidesPage.readGuideCta}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 rounded-2xl border border-[#8B5CF6]/25 bg-[#090916] p-7 sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                {dict.guidesPage.ctaHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8C0D4]">
                {dict.guidesPage.ctaBody}
              </p>
            </div>
            <Link
              to={buildLocalizedPath(locale, 'plans')}
              className="mt-5 inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] transition-colors hover:bg-[#8B5CF6] sm:mt-0"
            >
              <span>{dict.guidesPage.ctaButton}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
