import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Tv } from 'lucide-react';
import { useRef, useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import type { Dictionary } from '../i18n';

interface EntertainmentExperienceSectionProps {
  dict: Dictionary;
}

export function EntertainmentExperienceSection({ dict }: EntertainmentExperienceSectionProps) {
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
    prefersReducedMotion ? ['0%', '0%'] : ['-6%', '6%']
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#F8FAFC]/[0.08] bg-[#05050C]"
    >
      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Large Modern OLED Luxury Home Cinema Visual with Layered Parallax */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-[#F8FAFC]/10 bg-[#0F0F20] shadow-[0_28px_64px_-28px_rgba(0,0,0,0.85)] lg:min-h-[460px]">
              {!imgError ? (
                <motion.img
                  src={SITE_CONFIG.assets.devicesLivingRoom}
                  alt={dict.experience.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  onError={() => setImgError(true)}
                  style={{ y: imageY }}
                  className="absolute -top-[8%] h-[116%] w-full object-cover object-center will-change-transform"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#131328] p-8">
                  <Tv className="h-14 w-14 text-[#8B5CF6]/70" aria-hidden="true" />
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05050C]/55 via-transparent to-transparent"
              />
            </div>
          </motion.div>

          {/* Editorial Headline + Hairline-Separated Feature List */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
              {dict.experience.kicker}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {dict.experience.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#B8C0D4]">
              {dict.experience.subtitle}
            </p>

            <div className="mt-8 divide-y divide-[#F8FAFC]/[0.08] border-y border-[#F8FAFC]/[0.08]">
              {dict.experience.highlights.map((item, idx) => (
                <div key={item.id} className="flex items-start gap-5 py-5">
                  <span className="mt-0.5 font-mono text-xs font-medium text-[#8B5CF6] tabular-nums shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#B8C0D4]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
