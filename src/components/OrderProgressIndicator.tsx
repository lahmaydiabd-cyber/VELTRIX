import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildLocalizedPath, type Locale, type PageSlug } from '../config/site';
import type { Dictionary } from '../i18n';

interface OrderProgressIndicatorProps {
  locale: Locale;
  dict: Dictionary;
  currentStep: 1 | 2 | 3 | 4 | 5;
}

export function OrderProgressIndicator({
  locale,
  dict,
  currentStep,
}: OrderProgressIndicatorProps) {
  const steps: { number: 1 | 2 | 3 | 4 | 5; label: string; slug: PageSlug }[] = [
    { number: 1, label: dict.orderForm.steps.plan, slug: 'plans' },
    { number: 2, label: dict.orderForm.steps.deviceAndPlayer, slug: 'order/device-player' },
    { number: 3, label: dict.orderForm.steps.customer, slug: 'order/details' },
    { number: 4, label: dict.orderForm.steps.payment, slug: 'order/payment' },
    { number: 5, label: dict.orderForm.steps.confirmation, slug: 'order/confirmation' },
  ];

  return (
    <nav aria-label="Order progress" className="mb-8">
      <div className="mb-2 flex items-center justify-between text-xs text-[#8B93AB]">
        <span className="font-medium text-[#8B5CF6]">
          {dict.orderForm.stepIndicator
            .replace('{current}', String(currentStep))
            .replace('{total}', '5')}
        </span>
      </div>

      <ol className="grid grid-cols-2 gap-2 lg:flex lg:items-center lg:gap-1.5">
        {steps.map((item, idx) => {
          const isCurrent = item.number === currentStep;
          const isCompleted = item.number < currentStep;

          const cardClasses = `flex flex-1 items-center gap-2 rounded-lg border px-3 py-2.5 text-xs transition-colors ${
            isCurrent
              ? 'border-[#8B5CF6]/75 bg-[#8B5CF6]/12 text-[#F8FAFC]'
              : isCompleted
                ? 'border-[#F8FAFC]/14 bg-[#111124] text-[#F8FAFC]/90 hover:border-[#8B5CF6]/45 hover:text-[#F8FAFC]'
                : 'border-[#F8FAFC]/[0.07] bg-[#0C0C1A] text-[#8B93AB]'
          }`;

          const badge = (
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] tabular-nums ${
                isCurrent
                  ? 'bg-[#7C3AED] text-white font-semibold'
                  : isCompleted
                    ? 'bg-[#8B5CF6]/25 text-[#C084FC]'
                    : 'bg-[#F8FAFC]/[0.07] text-[#8B93AB]'
              }`}
            >
              {isCompleted ? <Check className="h-3 w-3" aria-hidden="true" /> : item.number}
            </span>
          );

          return (
            <li
              key={item.number}
              className={`flex flex-1 items-center gap-1.5 min-w-0 ${
                idx === steps.length - 1 ? 'col-span-2 lg:col-span-1' : ''
              }`}
            >
              {isCompleted ? (
                <Link
                  to={buildLocalizedPath(locale, item.slug)}
                  className={`${cardClasses} w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]`}
                >
                  {badge}
                  <span className="truncate font-medium">{item.label}</span>
                </Link>
              ) : (
                <div
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`${cardClasses} w-full`}
                >
                  {badge}
                  <span className="truncate font-medium">{item.label}</span>
                </div>
              )}

              {idx < steps.length - 1 && (
                <ArrowRight
                  className="hidden h-3.5 w-3.5 shrink-0 text-[#8B93AB]/50 sm:block"
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
