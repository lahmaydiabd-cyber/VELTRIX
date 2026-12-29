import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Compass, Play } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildLocalizedPath, SITE_CONFIG, type Locale } from '../config/site';
import type { Dictionary } from '../i18n';

interface HeroSectionProps {
  locale: Locale;
  dict: Dictionary;
  onExplorePlansClick?: () => void;
  onDiscoverMoreClick?: () => void;
}

interface PreviewTitle {
  id: string;
  title: string;
  meta: string;
  format: string;
  image: string;
  screenImage: string;
}

export function HeroSection({
  locale,
  dict,
  onExplorePlansClick,
  onDiscoverMoreClick,
}: HeroSectionProps) {
  const [backdropError, setBackdropError] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const backdropY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '8%']);
  const devicesY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 28]);

  // Pull real localized catalog titles and existing real photography for the TV, tablet & smartphone interfaces
  const movieVelvet = dict.showcase.movies.find((m) => m.imageKey === 'velvet') ?? dict.showcase.movies[0];
  const movieDetour = dict.showcase.movies.find((m) => m.imageKey === 'detour') ?? dict.showcase.movies[1] ?? dict.showcase.movies[0];
  const seriesChronicle = dict.showcase.series.find((s) => s.imageKey === 'chronicle') ?? dict.showcase.series[0];
  const moviePolar = dict.showcase.movies.find((m) => m.imageKey === 'polar') ?? dict.showcase.movies[0];

  const featuredItems: PreviewTitle[] = [
    {
      id: movieVelvet.id,
      title: movieVelvet.title,
      meta: `${movieVelvet.genreLabel} · ${movieVelvet.year}`,
      format: movieVelvet.format,
      image: SITE_CONFIG.assets.moviePosterVelvet,
      screenImage: SITE_CONFIG.assets.moviePosterVelvet,
    },
    {
      id: movieDetour.id,
      title: movieDetour.title,
      meta: `${movieDetour.genreLabel} · ${movieDetour.year}`,
      format: movieDetour.format,
      image: SITE_CONFIG.assets.moviePosterDetour,
      screenImage: SITE_CONFIG.assets.moviePosterDetour,
    },
    {
      id: seriesChronicle.id,
      title: seriesChronicle.title,
      meta: `${seriesChronicle.genreLabel} · ${seriesChronicle.seasons}`,
      format: seriesChronicle.format,
      image: SITE_CONFIG.assets.seriesPosterChronicle,
      screenImage: SITE_CONFIG.assets.seriesPosterChronicle,
    },
    {
      id: moviePolar.id,
      title: moviePolar.title,
      meta: `${moviePolar.genreLabel} · ${moviePolar.year}`,
      format: moviePolar.format,
      image: SITE_CONFIG.assets.moviePosterPolar,
      screenImage: SITE_CONFIG.assets.moviePosterPolar,
    },
  ];

  const activeItem = featuredItems[activeIndex] ?? featuredItems[0];
  const tabletItem = featuredItems[(activeIndex + 2) % featuredItems.length];
  const phoneItem = featuredItems[(activeIndex + 1) % featuredItems.length];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#F8FAFC]/[0.08] bg-[#05050C]"
    >
      {/* Subtle obsidian crystal prism & electric-violet light backdrop with layered parallax */}
      {!backdropError && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.img
            src={SITE_CONFIG.assets.cinemaBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="async"
            onError={() => setBackdropError(true)}
            style={{ y: backdropY }}
            className="absolute -top-[10%] h-[120%] w-full object-cover object-center opacity-[0.34] will-change-transform"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_62%_55%_at_72%_44%,rgba(124,58,237,0.22),transparent_70%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#05050C]/90 via-[#05050C]/72 to-[#05050C]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#05050C] via-[#05050C]/68 to-[#05050C]/80" />
        </div>
      )}

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Two-Column Editorial Split */}
        <div className="grid grid-cols-1 items-center gap-12 py-14 sm:py-18 lg:grid-cols-12 lg:gap-10 lg:py-22">
          {/* Left Column: Editorial Headline, Concise Copy & Primary/Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              {dict.hero.kicker}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.5rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-[#F8FAFC]">
              {dict.hero.headline}
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-[1.68] text-[#B8C0D4] sm:text-[16px]">
              {dict.hero.description}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {onExplorePlansClick ? (
                <button
                  type="button"
                  onClick={onExplorePlansClick}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] transition-all duration-150 hover:bg-[#8B5CF6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                >
                  <span>{dict.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <Link
                  to={buildLocalizedPath(locale, 'plans')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] transition-all duration-150 hover:bg-[#8B5CF6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
                >
                  <span>{dict.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}

              {onDiscoverMoreClick ? (
                <button
                  type="button"
                  onClick={onDiscoverMoreClick}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border border-[#F8FAFC]/18 bg-transparent px-6 py-3 text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#8B5CF6]/60 hover:text-[#C084FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  <Compass className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>{dict.hero.secondaryCta}</span>
                </button>
              ) : (
                <Link
                  to={buildLocalizedPath(locale, 'devices')}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg border border-[#F8FAFC]/18 bg-transparent px-6 py-3 text-sm font-medium text-[#F8FAFC] transition-colors duration-150 hover:border-[#8B5CF6]/60 hover:text-[#C084FC] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                >
                  <Compass className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>{dict.hero.secondaryCta}</span>
                </Link>
              )}
            </div>

            {/* Unboxed editorial trust metadata */}
            <div className="mt-9 flex flex-wrap items-center gap-x-2.5 gap-y-2 border-t border-[#F8FAFC]/[0.08] pt-5 text-xs text-[#8B93AB]">
              {dict.hero.trustPoints.map((point, index) => (
                <span key={point} className="inline-flex items-center gap-2.5">
                  <span>{point}</span>
                  {index < dict.hero.trustPoints.length - 1 && (
                    <span aria-hidden="true" className="text-[#8B5CF6]/60">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Interactive Floating Multi-Device Streaming Composition (OLED Smart TV, Tablet, Smartphone) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            style={{ y: devicesY }}
            className="relative lg:col-span-7 will-change-transform"
            aria-label={dict.hero.visualAlt}
          >
            {/* Subtle electric-violet ambient rim behind device cluster */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 top-6 bottom-8 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.22),transparent_68%)] blur-2xl"
            />
            {/* Primary 4K OLED Smart TV Frame */}
            <div className="relative sm:pb-12 sm:px-6">
              <div className="veltrix-float-tv">
                <div className="relative overflow-hidden rounded-[14px] border border-[#8B5CF6]/25 bg-[#090916] p-[6px] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.94),0_0_52px_-20px_rgba(124,58,237,0.32)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[9px] bg-[#080814]">
                  <img
                    key={activeItem.id}
                    src={activeItem.screenImage}
                    alt={`${activeItem.title} — ${activeItem.meta}`}
                    referrerPolicy="no-referrer"
                    loading="eager"
                    className="h-full w-full object-cover object-center transition-opacity duration-300"
                  />

                  {/* Subtle cinema contrast scrims */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050C]/95 via-[#05050C]/35 to-[#05050C]/40"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#05050C]/75 via-transparent to-transparent"
                  />

                  {/* TV Interface Header */}
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-3 sm:px-5 sm:py-3.5">
                    <span className="font-sans text-[10px] font-semibold tracking-[0.22em] text-[#F8FAFC]/90 sm:text-[11px]">
                      VELTRIX
                    </span>
                    <span className="font-mono text-[10px] text-[#C084FC] tabular-nums sm:text-[11px]">
                      {activeItem.format}
                    </span>
                  </div>

                  {/* TV Active Feature Title + Interactive Poster Rail */}
                  <div className="absolute inset-x-0 bottom-0 px-4 pb-3.5 sm:px-5 sm:pb-4">
                    <div className="flex items-end justify-between gap-4">
                      <div className="min-w-0">
                        <p className="truncate font-display text-lg font-semibold leading-tight text-[#F8FAFC] sm:text-2xl">
                          {activeItem.title}
                        </p>
                        <p className="mt-1 truncate text-[11px] text-[#B8C0D4] sm:text-xs">
                          {activeItem.meta}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7C3AED] text-white sm:h-9 sm:w-9"
                      >
                        <Play className="h-3.5 w-3.5 fill-current translate-x-[1px]" />
                      </span>
                    </div>

                    {/* Minimal electric-violet playback line */}
                    <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-[#F8FAFC]/15">
                      <div className="h-full w-2/5 rounded-full bg-[#8B5CF6]" />
                    </div>

                    {/* Interactive Mini Catalog Selector Rail */}
                    <div className="mt-3 hidden items-center gap-2 sm:flex">
                      {featuredItems.map((item, idx) => {
                        const isSelected = idx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={item.title}
                            aria-pressed={isSelected}
                            className={`group relative aspect-[16/9] w-16 overflow-hidden rounded-[4px] border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] md:w-20 ${
                              isSelected
                                ? 'border-[#8B5CF6] opacity-100'
                                : 'border-[#F8FAFC]/15 opacity-60 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={item.image}
                              alt=""
                              aria-hidden="true"
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Minimal Smart TV Stand Base */}
                <div aria-hidden="true" className="mx-auto flex flex-col items-center">
                  <div className="h-3 w-20 bg-gradient-to-b from-[#1B1B36] to-[#0F0F20]" />
                  <div className="h-[3px] w-44 rounded-full bg-gradient-to-r from-transparent via-[#2C2C54] to-transparent" />
                </div>
              </div>

              {/* Tablet Frame (Overlapping bottom-left on sm+, stacked cleanly below on mobile) */}
              <div className="mt-4 grid grid-cols-12 gap-3 sm:mt-0">
                <div className="veltrix-float-tablet col-span-8 sm:absolute sm:bottom-0 sm:left-0 sm:w-[39%] sm:z-10">
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 2) % featuredItems.length)}
                    aria-label={`${tabletItem.title} — ${tabletItem.format}`}
                    className="block w-full overflow-hidden rounded-[12px] border border-[#F8FAFC]/16 bg-[#0C0C1A] p-[5px] text-left shadow-[0_24px_48px_-16px_rgba(0,0,0,0.92)] transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[8px] bg-[#080814]">
                      <img
                        src={tabletItem.image}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#05050C]/95 via-[#05050C]/35 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-2.5 sm:p-3">
                        <p className="font-mono text-[9px] text-[#C084FC] tabular-nums">
                          {tabletItem.format}
                        </p>
                        <p className="mt-0.5 truncate font-display text-xs font-semibold text-[#F8FAFC] sm:text-sm">
                          {tabletItem.title}
                        </p>
                        <div className="mt-1.5 h-[1.5px] w-full rounded-full bg-[#F8FAFC]/15">
                          <div className="h-full w-3/5 rounded-full bg-[#8B5CF6]" />
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Smartphone Frame (Overlapping bottom-right on sm+, paired beside tablet on mobile) */}
                <div className="veltrix-float-phone col-span-4 sm:absolute sm:bottom-0 sm:right-0 sm:w-[19%] sm:z-10">
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % featuredItems.length)}
                    aria-label={`${phoneItem.title} — ${phoneItem.format}`}
                    className="block w-full overflow-hidden rounded-[16px] border border-[#F8FAFC]/16 bg-[#0C0C1A] p-[4px] text-left shadow-[0_24px_48px_-16px_rgba(0,0,0,0.92)] transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                  >
                    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[12px] bg-[#080814]">
                      <img
                        src={phoneItem.image}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        decoding="async"
                        className="h-full w-full object-cover object-center"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-1.5 mx-auto h-1 w-8 rounded-full bg-[#05050C]/80"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#05050C]/95 via-[#05050C]/25 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-2 sm:p-2.5">
                        <p className="truncate font-display text-[11px] font-semibold leading-tight text-[#F8FAFC]">
                          {phoneItem.title}
                        </p>
                        <div className="mt-1.5 flex items-center gap-1.5">
                          <span className="h-[1.5px] flex-1 rounded-full bg-[#F8FAFC]/20">
                            <span className="block h-full w-1/2 rounded-full bg-[#8B5CF6]" />
                          </span>
                          <Play className="h-2.5 w-2.5 shrink-0 fill-[#8B5CF6] text-[#8B5CF6]" aria-hidden="true" />
                        </div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Refined Full-Width Statistics Bar Highlighting Existing Service Features */}
        <div className="grid grid-cols-2 border-t border-[#F8FAFC]/[0.08] py-7 sm:py-8 lg:grid-cols-4 lg:divide-x lg:divide-[#F8FAFC]/[0.08]">
          {dict.hero.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-3 lg:py-0 ${
                idx === 0 ? 'pr-4 lg:pr-8' : 'px-0 sm:px-4 lg:px-8'
              } ${idx === 2 ? 'pr-4 border-t border-[#F8FAFC]/[0.06] lg:border-t-0' : ''} ${
                idx === 3 ? 'border-t border-[#F8FAFC]/[0.06] lg:border-t-0 lg:pr-0' : ''
              } ${idx % 2 === 1 ? 'pl-4 border-l border-[#F8FAFC]/[0.06] lg:border-l-0' : ''}`}
            >
              <p className="font-mono text-xl font-medium tracking-tight text-[#F8FAFC] tabular-nums sm:text-2xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-[#8B5CF6]">{stat.label}</p>
              <p className="mt-0.5 text-xs text-[#8B93AB]">{stat.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
