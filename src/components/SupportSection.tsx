import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Check, Headphones } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildLocalizedPath, SITE_CONFIG, type Locale } from '../config/site';
import type { Dictionary } from '../i18n';
import { WhatsAppCtaButton } from './WhatsAppCtaButton';

interface SupportSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export function SupportSection({ locale, dict }: SupportSectionProps) {
  const [imgError, setImgError] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? ['0%', '0%'] : ['-5%', '5%']
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#F8FAFC]/[0.08] bg-[#05050C]"
    >
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="overflow-hidden rounded-xl border border-[#F8FAFC]/10 bg-[#0F0F20] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Support Copy + Direct WhatsApp CTA (no visible phone number) */}
            <div className="space-y-6 lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
                  {dict.supportSection.kicker}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
                  {dict.supportSection.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#B8C0D4]">
                  {dict.supportSection.subtitle}
                </p>
              </div>

              <ul className="space-y-3">
                {dict.supportSection.bulletPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#F8FAFC]/90">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#F8FAFC]/[0.08] pt-5 text-xs text-[#8B93AB]">
                <span>
                  {dict.supportSection.hoursLabel}:{' '}
                  <strong className="font-mono text-[#F8FAFC] tabular-nums">
                    {SITE_CONFIG.contact.businessHours}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-[#8B5CF6]/60">
                  ·
                </span>
                <span className="font-medium text-[#C084FC]">
                  {dict.supportSection.languagesValue}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <WhatsAppCtaButton
                  label={dict.supportSection.ctaButton}
                  location="support_section"
                  locale={locale}
                />

                <Link
                  to={buildLocalizedPath(locale, 'contact')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#F8FAFC]/18 bg-transparent px-5 py-3 text-sm font-medium text-[#F8FAFC] hover:border-[#8B5CF6]/60 hover:text-[#C084FC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  <span>{dict.supportSection.secondaryLinkLabel}</span>
                  <ArrowRight className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Private Client Lounge Editorial Photograph with Layered Parallax */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-[#F8FAFC]/10 bg-[#0C0C1A]">
                {!imgError ? (
                  <motion.img
                    src={SITE_CONFIG.assets.supportConciergeStudio}
                    alt={dict.supportSection.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    onError={() => setImgError(true)}
                    style={{ y: imageY }}
                    className="absolute -top-[8%] h-[116%] w-full object-cover object-center will-change-transform"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#131328] p-8">
                    <Headphones className="h-12 w-12 text-[#8B5CF6]/70" aria-hidden="true" />
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050C]/45 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
