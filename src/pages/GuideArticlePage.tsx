import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Info,
  List,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildGuidePath, buildLocalizedPath, type Locale } from '../config/site';
import { loadGuideContent } from '../content/guides/loader';
import { getGuideById, getRelatedGuides } from '../content/guides/registry';
import type { GuideArticleContent, ResolvedGuideSummary } from '../content/guides/types';
import type { Dictionary } from '../i18n';
import type { FaqItem } from '../i18n/types';

interface GuideArticlePageProps {
  locale: Locale;
  dict: Dictionary;
  summary: ResolvedGuideSummary;
  onFaqsLoaded?: (faqs: FaqItem[]) => void;
}

export function GuideArticlePage({
  locale,
  dict,
  summary,
  onFaqsLoaded,
}: GuideArticlePageProps) {
  const [content, setContent] = useState<GuideArticleContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setOpenFaqIndex(0);

    loadGuideContent(locale, summary.id)
      .then((loaded) => {
        if (!active) return;
        setContent(loaded);
        setLoading(false);
        onFaqsLoaded?.(loaded?.faqs ?? []);
      })
      .catch(() => {
        if (!active) return;
        setContent(null);
        setLoading(false);
        onFaqsLoaded?.([]);
      });

    return () => {
      active = false;
    };
  }, [locale, summary.id, onFaqsLoaded]);

  const entry = getGuideById(summary.id);
  const relatedGuides = entry ? getRelatedGuides(entry, locale) : [];

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* 3-level Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-[#8B93AB]">
          <li>
            <Link
              to={buildLocalizedPath(locale, 'home')}
              className="rounded hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              {dict.seo.home.breadcrumbLabel}
            </Link>
          </li>
          <li aria-hidden="true" className="text-[#8B93AB]/60">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li>
            <Link
              to={buildLocalizedPath(locale, 'guides')}
              className="rounded hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              {dict.seo.guides.breadcrumbLabel}
            </Link>
          </li>
          <li aria-hidden="true" className="text-[#8B93AB]/60">
            <ChevronRight className="h-3.5 w-3.5" />
          </li>
          <li aria-current="page" className="font-medium text-[#F8FAFC]">
            {summary.meta.breadcrumbLabel}
          </li>
        </ol>
      </nav>

      {/* Article Header */}
      <header className="max-w-3xl border-b border-[#F8FAFC]/[0.08] pb-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#8B93AB]">
          <span className="font-semibold uppercase tracking-wider text-[#C084FC]">
            {dict.guidesPage.categories[summary.category]}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {summary.meta.readingTimeMinutes} {dict.guidesPage.minReadSuffix}
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            {dict.guidesPage.publishedLabel}: {summary.publishedAt}
          </span>
          {summary.updatedAt !== summary.publishedAt && (
            <span className="inline-flex items-center gap-1.5 tabular-nums">
              {dict.guidesPage.updatedLabel}: {summary.updatedAt}
            </span>
          )}
        </div>

        <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-[2.75rem]">
          {summary.meta.title}
        </h1>

        <p className="mt-4 text-base leading-relaxed text-[#B8C0D4] sm:text-lg">
          {summary.meta.description}
        </p>

        <p className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#F8FAFC]/10 bg-[#090916] px-4 py-3 text-xs leading-relaxed text-[#B8C0D4]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
          <span>{dict.guidesPage.playerDisclaimer}</span>
        </p>
      </header>

      {loading ? (
        <div className="mt-10 space-y-5" aria-busy="true" aria-label={dict.guidesPage.loadingLabel}>
          <div className="h-28 max-w-3xl animate-pulse rounded-2xl bg-[#0F0F20]" />
          <div className="h-6 max-w-md animate-pulse rounded bg-[#0F0F20]" />
          <div className="h-4 max-w-3xl animate-pulse rounded bg-[#0F0F20]" />
          <div className="h-4 max-w-2xl animate-pulse rounded bg-[#0F0F20]" />
        </div>
      ) : !content ? (
        <div className="mt-10 rounded-2xl border border-[#F8FAFC]/10 bg-[#0F0F20] p-8">
          <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
            {dict.guidesPage.notFoundTitle}
          </h2>
          <p className="mt-2 text-sm text-[#B8C0D4]">{dict.guidesPage.notFoundBody}</p>
          <Link
            to={buildLocalizedPath(locale, 'guides')}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C084FC] hover:text-[#F8FAFC]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.guidesPage.backToGuidesLabel}</span>
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:items-start">
          {/* Main Readable Article Column */}
          <div className="min-w-0 max-w-[70ch]">
            {/* Mobile Collapsible Table of Contents */}
            <details className="mb-8 rounded-xl border border-[#F8FAFC]/10 bg-[#0F0F20] p-4 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#F8FAFC]">
                <span className="inline-flex items-center gap-2">
                  <List className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  {dict.guidesPage.tocHeading}
                </span>
                <ChevronDown className="h-4 w-4 text-[#8B93AB]" aria-hidden="true" />
              </summary>
              <nav aria-label={dict.guidesPage.tocHeading} className="mt-3 border-t border-[#F8FAFC]/[0.08] pt-3">
                <ul className="space-y-2 text-sm">
                  {content.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-[#B8C0D4] transition-colors hover:text-[#C084FC]"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  {content.faqs && content.faqs.length > 0 && (
                    <li>
                      <a
                        href="#guide-faq"
                        className="text-[#B8C0D4] transition-colors hover:text-[#C084FC]"
                      >
                        {dict.guidesPage.faqHeading}
                      </a>
                    </li>
                  )}
                </ul>
              </nav>
            </details>

            {/* Key Takeaways */}
            {content.keyTakeaways.length > 0 && (
              <section className="mb-10 rounded-2xl border border-[#8B5CF6]/25 bg-[#0F0F20] p-6">
                <h2 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  {dict.guidesPage.keyTakeawaysHeading}
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#B8C0D4]">
                  {content.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Article Sections */}
            <div className="space-y-11">
              {content.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-[1.65rem]">
                    {section.heading}
                  </h2>

                  {section.paragraphs && (
                    <div className="mt-4 space-y-4 text-[15px] leading-[1.75] text-[#B8C0D4] sm:text-base">
                      {section.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="mt-5 space-y-2.5 pl-5 text-[15px] leading-[1.7] text-[#B8C0D4] list-disc marker:text-[#8B5CF6] sm:text-base">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {section.steps && (
                    <ol className="mt-6 space-y-4">
                      {section.steps.map((step, sIdx) => (
                        <li
                          key={sIdx}
                          className="flex gap-4 rounded-xl border border-[#F8FAFC]/[0.08] bg-[#090916] p-4 sm:p-5"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 font-mono text-xs font-semibold text-[#C084FC] tabular-nums">
                            {sIdx + 1}
                          </span>
                          <div>
                            <h3 className="text-sm font-semibold text-[#F8FAFC] sm:text-[15px]">
                              {step.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#B8C0D4]">
                              {step.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}

                  {section.table && (
                    <div className="mt-6 overflow-x-auto rounded-xl border border-[#F8FAFC]/10 bg-[#090916]">
                      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                        {section.table.caption && (
                          <caption className="border-b border-[#F8FAFC]/[0.08] px-4 py-3 text-left text-xs font-medium text-[#8B93AB]">
                            {section.table.caption}
                          </caption>
                        )}
                        <thead>
                          <tr className="border-b border-[#F8FAFC]/10 bg-[#0F0F20]">
                            {section.table.headers.map((head, hIdx) => (
                              <th
                                key={hIdx}
                                scope="col"
                                className="px-4 py-3 text-xs font-semibold uppercase tracking-wide text-[#F8FAFC]"
                              >
                                {head}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F8FAFC]/[0.06]">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-medium text-[#F8FAFC]'
                                      : 'text-[#B8C0D4]'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.callout && (
                    <aside
                      className={`mt-6 rounded-xl border p-4 sm:p-5 ${
                        section.callout.tone === 'warning'
                          ? 'border-amber-500/30 bg-amber-500/[0.06]'
                          : 'border-[#8B5CF6]/30 bg-[#8B5CF6]/[0.06]'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {section.callout.tone === 'warning' ? (
                          <AlertTriangle
                            className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
                            aria-hidden="true"
                          />
                        ) : (
                          <Info
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#C084FC]"
                            aria-hidden="true"
                          />
                        )}
                        <div>
                          <p className="text-sm font-semibold text-[#F8FAFC]">
                            {section.callout.title}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#B8C0D4]">
                            {section.callout.body}
                          </p>
                        </div>
                      </div>
                    </aside>
                  )}
                </section>
              ))}
            </div>

            {/* Visible FAQ Accordion (matched 1:1 with FAQPage JSON-LD) */}
            {content.faqs && content.faqs.length > 0 && (
              <section
                id="guide-faq"
                className="mt-14 scroll-mt-24 border-t border-[#F8FAFC]/[0.08] pt-10"
              >
                <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                  {dict.guidesPage.faqHeading}
                </h2>
                <div className="mt-5 space-y-3">
                  {content.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-[#F8FAFC]/10 bg-[#0F0F20]"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#F8FAFC] transition-colors hover:text-[#C084FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-xl sm:text-[15px]"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#8B5CF6] transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {isOpen && (
                          <p className="border-t border-[#F8FAFC]/[0.06] px-5 py-4 text-sm leading-relaxed text-[#B8C0D4]">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Helpful Internal Links */}
            {content.internalLinks.length > 0 && (
              <section className="mt-12 border-t border-[#F8FAFC]/[0.08] pt-10">
                <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                  {dict.guidesPage.helpfulLinksHeading}
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {content.internalLinks.map((link, idx) => {
                    const href =
                      link.type === 'page'
                        ? buildLocalizedPath(locale, link.page)
                        : (() => {
                            const targetEntry = getGuideById(link.guideId);
                            const targetMeta = targetEntry?.translations[locale];
                            return targetMeta
                              ? buildGuidePath(locale, targetMeta.slug)
                              : buildLocalizedPath(locale, 'guides');
                          })();
                    return (
                      <Link
                        key={idx}
                        to={href}
                        className="group rounded-xl border border-[#F8FAFC]/10 bg-[#090916] p-4 transition-colors hover:border-[#8B5CF6]/50"
                      >
                        <div className="flex items-center justify-between gap-2 text-sm font-semibold text-[#F8FAFC] group-hover:text-[#C084FC]">
                          <span>{link.label}</span>
                          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#8B93AB]">
                          {link.description}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Back link + Bottom CTA */}
            <div className="mt-12 rounded-2xl border border-[#8B5CF6]/25 bg-[#0F0F20] p-6 sm:p-7">
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                {dict.guidesPage.ctaHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8C0D4]">
                {dict.guidesPage.ctaBody}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to={buildLocalizedPath(locale, 'plans')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] transition-colors hover:bg-[#8B5CF6]"
                >
                  <span>{dict.guidesPage.ctaButton}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to={buildLocalizedPath(locale, 'guides')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#F8FAFC]/14 bg-[#131328] px-5 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/50"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>{dict.guidesPage.backToGuidesLabel}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Sticky Desktop Sidebar: Table of Contents */}
          <aside className="hidden lg:block lg:sticky lg:top-24">
            <div className="rounded-xl border border-[#F8FAFC]/10 bg-[#0F0F20] p-5">
              <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8B5CF6]">
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.guidesPage.tocHeading}
              </h2>
              <nav aria-label={dict.guidesPage.tocHeading} className="mt-4">
                <ul className="space-y-2.5 text-xs leading-relaxed">
                  {content.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-[#B8C0D4] transition-colors hover:text-[#F8FAFC]"
                      >
                        {section.heading}
                      </a>
                    </li>
                  ))}
                  {content.faqs && content.faqs.length > 0 && (
                    <li>
                      <a
                        href="#guide-faq"
                        className="text-[#B8C0D4] transition-colors hover:text-[#F8FAFC]"
                      >
                        {dict.guidesPage.faqHeading}
                      </a>
                    </li>
                  )}
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      )}

      {/* Related Guides */}
      {relatedGuides.length > 0 && (
        <section className="mt-16 border-t border-[#F8FAFC]/[0.08] pt-12">
          <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
            {dict.guidesPage.relatedGuidesHeading}
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {relatedGuides.map((rel) => (
              <Link
                key={rel.id}
                to={rel.path}
                className="group flex flex-col justify-between rounded-xl border border-[#F8FAFC]/10 bg-[#0F0F20] p-5 transition-colors hover:border-[#8B5CF6]/50"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C084FC]">
                    {dict.guidesPage.categories[rel.category]}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold leading-snug text-[#F8FAFC] group-hover:text-[#C084FC]">
                    {rel.meta.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#8B93AB] line-clamp-3">
                    {rel.meta.excerpt}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#C084FC]">
                  {dict.guidesPage.readGuideCta}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
