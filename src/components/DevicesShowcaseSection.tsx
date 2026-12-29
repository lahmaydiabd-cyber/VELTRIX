import { motion } from 'framer-motion';
import { ArrowRight, Laptop, Monitor, Smartphone, Tablet, Tv } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { buildLocalizedPath, SITE_CONFIG, type Locale } from '../config/site';
import type { Dictionary } from '../i18n';

interface DevicesShowcaseSectionProps {
  locale: Locale;
  dict: Dictionary;
  showCtaLink?: boolean;
  extendedLayout?: boolean;
  headingTag?: 'h1' | 'h2';
}

function getCategoryIcon(id: string) {
  switch (id) {
    case 'samsung':
    case 'lg':
    case 'android-tv':
    case 'fire-tv':
      return Tv;
    case 'apple':
      return Tablet;
    case 'mobile':
      return Smartphone;
    case 'desktop':
      return Laptop;
    default:
      return Monitor;
  }
}

export function DevicesShowcaseSection({
  locale,
  dict,
  showCtaLink = true,
  extendedLayout = false,
  headingTag = 'h2',
}: DevicesShowcaseSectionProps) {
  const HeadingTag = headingTag;
  const [livingRoomErr, setLivingRoomErr] = useState(false);

  return (
    <section className="relative overflow-hidden border-b border-[#F8FAFC]/[0.08] bg-[#05050C]">
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              {dict.devicesSection.kicker}
            </p>
            <HeadingTag className="font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {dict.devicesSection.title}
            </HeadingTag>
            <p className="text-base leading-relaxed text-[#B8C0D4]">
              {dict.devicesSection.subtitle}
            </p>
          </div>

          {showCtaLink && (
            <Link
              to={buildLocalizedPath(locale, 'devices')}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-lg border border-[#F8FAFC]/15 px-5 py-2.5 text-sm font-medium text-[#F8FAFC] hover:border-[#8B5CF6]/60 hover:text-[#C084FC] transition-colors whitespace-nowrap md:self-auto"
            >
              <span>{dict.devicesSection.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
            </Link>
          )}
        </div>

        {extendedLayout && (
          <div className="mt-10 relative overflow-hidden rounded-xl border border-[#F8FAFC]/10 bg-[#0F0F20] shadow-[0_28px_64px_-28px_rgba(0,0,0,0.85)]">
            {!livingRoomErr ? (
              <img
                src={SITE_CONFIG.assets.devicesLivingRoom}
                alt={dict.devicesSection.imageAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={() => setLivingRoomErr(true)}
                className="aspect-[16/8] w-full object-cover object-center"
              />
            ) : (
              <div className="flex aspect-[16/8] items-center justify-center bg-[#131328] p-6">
                <Tv className="h-10 w-10 text-[#8B5CF6]/70" aria-hidden="true" />
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050C]/50 via-transparent to-transparent"
            />
          </div>
        )}

        {/* Supported Device Platforms — Clean Editorial Hairline Grid */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#F8FAFC]/[0.08] border-y border-[#F8FAFC]/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
          {dict.devicesSection.items.map((device, index) => {
            const Icon = getCategoryIcon(device.id);
            const isSpanFull =
              index === dict.devicesSection.items.length - 1 &&
              dict.devicesSection.items.length % 3 === 1;
            return (
              <motion.div
                key={device.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.25, delay: index * 0.025, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col justify-between p-6 transition-colors hover:bg-[#0F0F20]/70 sm:border-b sm:border-[#F8FAFC]/[0.08] ${
                  isSpanFull ? 'sm:col-span-2 lg:col-span-3' : 'lg:border-r lg:border-[#F8FAFC]/[0.08] lg:[&:nth-child(3n)]:border-r-0'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[#F8FAFC]">
                      {device.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#8B5CF6]">{device.platforms}</p>
                  </div>
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#8B93AB] group-hover:text-[#8B5CF6] transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#B8C0D4]">{device.description}</p>
              </motion.div>
            );
          })}
        </div>

        {extendedLayout && dict.devicesSection.howItWorksLinkLabel && (
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-[#B8C0D4]">
            <Link
              to={buildLocalizedPath(locale, 'how-it-works')}
              className="inline-flex items-center gap-2 text-[#C084FC] hover:text-[#F8FAFC] underline decoration-[#8B5CF6]/45 underline-offset-4 transition-colors"
            >
              <span>{dict.devicesSection.howItWorksLinkLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
