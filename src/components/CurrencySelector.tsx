import { Globe } from 'lucide-react';
import { CURRENCIES, SUPPORTED_CURRENCIES, type CurrencyCode } from '../config/site';
import { isSupportedCurrency } from '../utils/currency';

interface CurrencySelectorProps {
  currency: CurrencyCode;
  onCurrencyChange: (next: CurrencyCode) => void;
  label: string;
  compact?: boolean;
  id?: string;
}

export function CurrencySelector({
  currency,
  onCurrencyChange,
  label,
  compact = false,
  id = 'veltrix-currency-select',
}: CurrencySelectorProps) {
  return (
    <div className={compact ? 'inline-flex items-center gap-2' : 'space-y-1.5'}>
      {!compact && (
        <label htmlFor={id} className="block text-xs font-medium text-[#8B93AB]">
          {label}
        </label>
      )}
      <div className="relative inline-flex items-center">
        <Globe
          className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#8B5CF6]"
          aria-hidden="true"
        />
        <select
          id={id}
          aria-label={label}
          value={currency}
          onChange={(e) => {
            const next = e.target.value;
            if (isSupportedCurrency(next)) {
              onCurrencyChange(next);
            }
          }}
          className={`appearance-none rounded-lg border border-[#F8FAFC]/12 bg-[#111124] pl-9 pr-8 font-mono text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#8B5CF6]/55 focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30 ${
            compact ? 'h-9 min-w-[126px]' : 'h-10 min-w-[164px]'
          }`}
        >
          {SUPPORTED_CURRENCIES.map((code) => {
            const cfg = CURRENCIES[code];
            return (
              <option key={code} value={code} className="bg-[#0F0F20] text-[#F8FAFC]">
                {cfg.label}
              </option>
            );
          })}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 text-[10px] text-[#8B93AB]"
        >
          ▾
        </span>
      </div>
    </div>
  );
}
