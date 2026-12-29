import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildLocalizedPath, type Locale } from '../config/site';
import type { Dictionary } from '../i18n';

interface FaqAccordionSectionProps {
  locale: Locale;
  dict: Dictionary;
  limit?: number;
  showAllLink?: boolean;
  headingTag?: 'h1' | 'h2';
}

export function FaqAccordionSection({
  locale,
  dict,
  limit,
  showAllLink = true,
  headingTag = 'h2',
}: FaqAccordionSectionProps) {
  const HeadingTag = headingTag;
  const QuestionHeadingTag = headingTag === 'h1' ? 'h2' : 'h3';
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = limit ? dict.faqSection.items.slice(0, limit) : dict.faqSection.items;

  return (
    <section className="relative bg-[#090916]">
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
            {dict.faqSection.kicker}
          </p>
          <HeadingTag className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {dict.faqSection.title}
          </HeadingTag>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#B8C0D4]">
            {dict.faqSection.subtitle}
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#F8FAFC]/[0.08] border-y border-[#F8FAFC]/[0.08]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;

            return (
              <div key={item.question}>
                <QuestionHeadingTag>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-left font-sans text-sm font-semibold text-[#F8FAFC] hover:text-[#C084FC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#8B5CF6] sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#8B5CF6]' : 'text-[#8B93AB]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </QuestionHeadingTag>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                      className="pb-5 text-sm leading-relaxed text-[#B8C0D4]"
                    >
                      {item.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {showAllLink && (
          <div className="mt-9 text-center">
            <Link
              to={buildLocalizedPath(locale, 'faq')}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-[#F8FAFC]/15 px-6 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#8B5CF6]/60 hover:text-[#C084FC] transition-colors"
            >
              {dict.faqSection.ctaLabel}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
