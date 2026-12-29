import { motion } from 'framer-motion';
import {
  Compass,
  Drama,
  Film,
  Flame,
  Laugh,
  Orbit,
  ShieldAlert,
  Tv,
} from 'lucide-react';
import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import type { Dictionary } from '../i18n';

interface MoviesSeriesShowcaseSectionProps {
  dict: Dictionary;
}

type CategoryId = Dictionary['showcase']['categories'][number]['id'];
type ArtworkKey =
  | Dictionary['showcase']['movies'][number]['imageKey']
  | Dictionary['showcase']['series'][number]['imageKey'];

function getPhotoSource(imageKey: ArtworkKey): string {
  switch (imageKey) {
    case 'eclipse':
      return SITE_CONFIG.assets.moviePosterEclipse;
    case 'midnight':
      return SITE_CONFIG.assets.moviePosterMidnight;
    case 'velvet':
      return SITE_CONFIG.assets.moviePosterVelvet;
    case 'detour':
      return SITE_CONFIG.assets.moviePosterDetour;
    case 'polar':
      return SITE_CONFIG.assets.moviePosterPolar;
    case 'chronicle':
      return SITE_CONFIG.assets.seriesPosterChronicle;
    case 'abyss':
      return SITE_CONFIG.assets.seriesPosterAbyss;
    case 'orbital':
      return SITE_CONFIG.assets.seriesPosterOrbital;
    case 'citadel':
      return SITE_CONFIG.assets.seriesPosterCitadel;
    case 'harbor':
      return SITE_CONFIG.assets.seriesPosterHarbor;
  }
}

function getCategoryBackdrop(categoryId: CategoryId): string {
  switch (categoryId) {
    case 'action':
      return SITE_CONFIG.assets.seriesPosterHarbor;
    case 'drama':
      return SITE_CONFIG.assets.moviePosterVelvet;
    case 'scifi':
      return SITE_CONFIG.assets.seriesPosterOrbital;
    case 'thriller':
      return SITE_CONFIG.assets.seriesPosterCitadel;
    case 'comedy':
      return SITE_CONFIG.assets.moviePosterDetour;
    case 'documentary':
      return SITE_CONFIG.assets.moviePosterPolar;
  }
}

function PosterCard({
  title,
  genreLabel,
  metaLine,
  formatLabel,
  artworkKey,
  isHighlighted,
}: {
  title: string;
  genreLabel: string;
  metaLine: string;
  formatLabel: string;
  artworkKey: ArtworkKey;
  isHighlighted: boolean;
}) {
  const [imgError, setImgError] = useState(false);
  const photoSrc = getPhotoSource(artworkKey);

  return (
    <article
      className={`group relative w-[205px] shrink-0 overflow-hidden rounded-xl border bg-[#0F0F20] transition-all duration-300 ease-out hover:-translate-y-1 sm:w-[232px] lg:w-[248px] ${
        isHighlighted
          ? 'border-[#8B5CF6] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.9)]'
          : 'border-[#F8FAFC]/[0.08] hover:border-[#8B5CF6]/60 hover:shadow-[0_22px_44px_-22px_rgba(0,0,0,0.92)]'
      }`}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#0C0C1A]">
        {!imgError ? (
          <img
            src={photoSrc}
            alt={`${title} — ${genreLabel}`}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.045]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#131328] p-6">
            <Film className="h-10 w-10 text-[#8B5CF6]/60" aria-hidden="true" />
          </div>
        )}

        {/* Measured cinema scrim for readable title & genre contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050C] via-[#05050C]/40 to-transparent transition-opacity duration-300 group-hover:via-[#05050C]/30"
        />

        <div className="absolute inset-x-0 bottom-0 p-4 transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
          <p className="text-[11px] font-medium text-[#C084FC]">
            {formatLabel} · <span className="font-mono tabular-nums">{metaLine}</span>
          </p>
          <h4 className="mt-1 font-display text-base font-semibold leading-snug text-[#F8FAFC]">
            {title}
          </h4>
          <p className="mt-1 text-xs text-[#B8C0D4]">{genreLabel}</p>
        </div>
      </div>
    </article>
  );
}

function getCategoryIcon(id: CategoryId) {
  switch (id) {
    case 'action':
      return Flame;
    case 'drama':
      return Drama;
    case 'scifi':
      return Orbit;
    case 'thriller':
      return ShieldAlert;
    case 'comedy':
      return Laugh;
    case 'documentary':
      return Compass;
  }
}

export function MoviesSeriesShowcaseSection({ dict }: MoviesSeriesShowcaseSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [failedCategories, setFailedCategories] = useState<Record<string, boolean>>({});

  const orderedMovies =
    selectedCategory === 'all'
      ? dict.showcase.movies
      : [
          ...dict.showcase.movies.filter((m) => m.categoryId === selectedCategory),
          ...dict.showcase.movies.filter((m) => m.categoryId !== selectedCategory),
        ];

  const orderedSeries =
    selectedCategory === 'all'
      ? dict.showcase.series
      : [
          ...dict.showcase.series.filter((s) => s.categoryId === selectedCategory),
          ...dict.showcase.series.filter((s) => s.categoryId !== selectedCategory),
        ];

  return (
    <section
      id="showcase-section"
      className="relative overflow-hidden border-b border-[#F8FAFC]/[0.08] bg-[#090916]"
    >
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header + Filter Reset */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              {dict.showcase.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {dict.showcase.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B8C0D4]">
              {dict.showcase.subtitle}
            </p>
          </div>

          {selectedCategory !== 'all' && (
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className="self-start rounded-lg border border-[#8B5CF6]/45 bg-[#8B5CF6]/10 px-4 py-2 text-xs font-medium text-[#C084FC] hover:bg-[#8B5CF6]/20 transition-colors whitespace-nowrap shrink-0 lg:self-auto"
            >
              {dict.showcase.clearFilterLabel}
            </button>
          )}
        </motion.div>

        {/* Trending Movies — Seamless Infinite Scrolling Gallery */}
        <div className="space-y-5">
          <div className="flex items-end justify-between gap-4 border-b border-[#F8FAFC]/[0.07] pb-4">
            <div>
              <div className="flex items-center gap-2 text-[#8B5CF6]">
                <Film className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-sans text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                  {dict.showcase.trendingMoviesTitle}
                </h3>
              </div>
              <p className="mt-1 text-sm text-[#8B93AB]">{dict.showcase.trendingMoviesSubtitle}</p>
            </div>
          </div>

          <div className="veltrix-marquee-container veltrix-marquee-mask no-scrollbar -mx-4 overflow-hidden px-0 py-2 sm:-mx-6 lg:-mx-8">
            <div className="veltrix-marquee-track veltrix-marquee-left">
              {[0, 1].map((halfIdx) => (
                <div
                  key={halfIdx}
                  aria-hidden={halfIdx === 1}
                  className="flex shrink-0 gap-4 pr-4"
                >
                  {[...orderedMovies, ...orderedMovies].map((movie, itemIdx) => (
                    <PosterCard
                      key={`${movie.id}-${halfIdx}-${itemIdx}`}
                      title={movie.title}
                      genreLabel={movie.genreLabel}
                      metaLine={movie.year}
                      formatLabel={movie.format}
                      artworkKey={movie.imageKey}
                      isHighlighted={
                        selectedCategory !== 'all' && movie.categoryId === selectedCategory
                      }
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Popular Series — Seamless Reverse Infinite Scrolling Gallery */}
        <div className="space-y-5">
          <div className="flex items-end justify-between gap-4 border-b border-[#F8FAFC]/[0.07] pb-4">
            <div>
              <div className="flex items-center gap-2 text-[#8B5CF6]">
                <Tv className="h-4 w-4 shrink-0" aria-hidden="true" />
                <h3 className="font-sans text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                  {dict.showcase.popularSeriesTitle}
                </h3>
              </div>
              <p className="mt-1 text-sm text-[#8B93AB]">{dict.showcase.popularSeriesSubtitle}</p>
            </div>
          </div>

          <div className="veltrix-marquee-container veltrix-marquee-mask no-scrollbar -mx-4 overflow-hidden px-0 py-2 sm:-mx-6 lg:-mx-8">
            <div className="veltrix-marquee-track veltrix-marquee-right">
              {[0, 1].map((halfIdx) => (
                <div
                  key={halfIdx}
                  aria-hidden={halfIdx === 1}
                  className="flex shrink-0 gap-4 pr-4"
                >
                  {[...orderedSeries, ...orderedSeries].map((series, itemIdx) => (
                    <PosterCard
                      key={`${series.id}-${halfIdx}-${itemIdx}`}
                      title={series.title}
                      genreLabel={series.genreLabel}
                      metaLine={series.seasons}
                      formatLabel={series.format}
                      artworkKey={series.imageKey}
                      isHighlighted={
                        selectedCategory !== 'all' && series.categoryId === selectedCategory
                      }
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Explore Categories — Photographic Genre Tiles */}
        <div className="space-y-5 border-t border-[#F8FAFC]/[0.08] pt-10">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold text-[#F8FAFC]">
              {dict.showcase.categoriesTitle}
            </h3>
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === 'all'
                  ? 'bg-[#7C3AED] text-white'
                  : 'border border-[#F8FAFC]/12 bg-[#111124] text-[#B8C0D4] hover:text-[#F8FAFC]'
              }`}
            >
              {dict.showcase.allCategoriesLabel}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dict.showcase.categories.map((cat) => {
              const Icon = getCategoryIcon(cat.id);
              const active = selectedCategory === cat.id;
              const backdropSrc = getCategoryBackdrop(cat.id);
              const imgFailed = Boolean(failedCategories[cat.id]);

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(active ? 'all' : cat.id)}
                  aria-pressed={active}
                  className={`group relative flex min-h-[112px] items-center gap-4 overflow-hidden rounded-xl border p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                    active
                      ? 'border-[#8B5CF6] shadow-[0_14px_32px_-18px_rgba(0,0,0,0.85)]'
                      : 'border-[#F8FAFC]/[0.08] hover:border-[#8B5CF6]/50'
                  }`}
                >
                  {!imgFailed && (
                    <img
                      src={backdropSrc}
                      alt=""
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedCategories((prev) => ({
                          ...prev,
                          [cat.id]: true,
                        }))
                      }
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-42 transition-transform duration-500 ease-out group-hover:scale-[1.03] group-hover:opacity-55"
                    />
                  )}

                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-[#05050C]/95 via-[#05050C]/80 to-[#1D1536]/55'
                        : 'bg-gradient-to-r from-[#05050C]/95 via-[#05050C]/82 to-[#05050C]/48'
                    }`}
                  />

                  <div
                    className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                      active
                        ? 'border-[#8B5CF6]/70 bg-[#8B5CF6]/20 text-[#C084FC]'
                        : 'border-[#F8FAFC]/15 bg-[#111124]/80 text-[#8B5CF6]'
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="relative z-10 min-w-0">
                    <p className="font-sans text-base font-semibold text-[#F8FAFC]">{cat.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#B8C0D4]">{cat.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
