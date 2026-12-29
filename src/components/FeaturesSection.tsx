import type { Dictionary } from '../i18n';

interface FeaturesSectionProps {
  dict: Dictionary;
}

export function FeaturesSection({ dict }: FeaturesSectionProps) {
  return (
    <section className="border-b border-[#F8FAFC]/[0.08] bg-[#090916]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
            {dict.features.kicker}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {dict.features.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#B8C0D4]">{dict.features.subtitle}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {dict.features.items.map((item) => (
            <div
              key={item.number}
              className="rounded-xl border border-[#F8FAFC]/[0.08] bg-[#0F0F20] p-6 sm:p-7 transition-colors hover:border-[#8B5CF6]/40"
            >
              <span className="font-mono text-xs font-medium text-[#8B5CF6] tabular-nums">
                {item.number}.
              </span>
              <h3 className="mt-2 font-sans text-lg font-semibold text-[#F8FAFC]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#B8C0D4]">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
