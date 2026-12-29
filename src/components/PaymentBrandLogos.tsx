import { useId } from 'react';
import type { PaymentMethodId } from '../config/site';

const PAYPAL_P_PATH =
  'M7.076 21.338H2.47a.641.641 0 0 1-.633-.74L4.945.901C5.022.382 5.466 0 5.992 0h7.46c3.218 0 5.563.66 6.974 1.964 1.38 1.275 1.83 3.09 1.34 5.399-.714 3.376-2.738 5.09-6.07 5.09H12.3c-.525 0-.968.382-1.045.9l-1.077 6.84-.102.645a.641.641 0 0 1-.633.504z';

const VISA_PATH =
  'M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z';

const BITCOIN_PATH =
  'M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.548v-.002zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.705-.167-1.065-.25l.525-2.14-1.315-.33-.54 2.153c-.285-.067-.57-.13-.855-.19l-1.815-.45-1.08 4.35s.585.135.57.15c.315.075.375.48.375.48l-.375 1.515s-.225.09-.54 0c-.3-.075-.57-.15-.57-.15l-1.095 4.425s.69.18 1.35.345l.93 2.34 1.32.33-.525-2.13c.36.105.72.195 1.08.285l.525 2.13 1.32.33.54-2.16c2.22.42 3.885.255 4.59-1.8.555-1.635-.03-2.58-1.2-3.21.855-.195 1.5-1.02 1.68-2.58z';

interface SizeProps {
  compact?: boolean;
}

export function PayPalLogo({ compact = false }: SizeProps) {
  const rawId = useId();
  const clipId = `pp-overlap-${rawId.replace(/:/g, '')}`;

  return (
    <svg
      viewBox="0 0 28 27"
      className={`pointer-events-none shrink-0 select-none ${compact ? 'h-[18px] w-[19px]' : 'h-6 w-[25px]'}`}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={PAYPAL_P_PATH} transform="translate(0.6 0.5)" />
        </clipPath>
      </defs>
      {/* Back P (PayPal Blue) */}
      <path d={PAYPAL_P_PATH} transform="translate(0.6 0.5)" fill="#0079C1" />
      {/* Front P (PayPal Light Blue) */}
      <path d={PAYPAL_P_PATH} transform="translate(4.8 4.4) scale(0.95)" fill="#009CDE" />
      {/* Authentic Overlapping Fold (PayPal Deep Navy) */}
      <g clipPath={`url(#${clipId})`}>
        <path d={PAYPAL_P_PATH} transform="translate(4.8 4.4) scale(0.95)" fill="#003087" />
      </g>
    </svg>
  );
}

export function VisaLogo({ compact = false }: SizeProps) {
  return (
    <svg
      viewBox="0 7.5 24 9"
      className={`pointer-events-none shrink-0 select-none ${compact ? 'h-[13px] w-auto' : 'h-[17px] w-auto'}`}
      aria-hidden="true"
    >
      <path d={VISA_PATH} fill="#FFFFFF" />
    </svg>
  );
}

export function MastercardLogo({ compact = false }: SizeProps) {
  return (
    <svg
      viewBox="0 0 40 24"
      className={`pointer-events-none shrink-0 select-none ${compact ? 'h-[18px] w-[30px]' : 'h-6 w-10'}`}
      aria-hidden="true"
    >
      <circle cx="13" cy="12" r="11" fill="#EB001B" />
      <circle cx="27" cy="12" r="11" fill="#F79E1B" />
      <path d="M20 3.515 A11 11 0 0 1 20 20.485 A11 11 0 0 1 20 3.515 Z" fill="#FF5F00" />
    </svg>
  );
}

export function BitcoinLogo({ compact = false }: SizeProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`pointer-events-none shrink-0 select-none ${compact ? 'h-[18px] w-[18px]' : 'h-6 w-6'}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.4" fill="#FFFFFF" />
      <path d={BITCOIN_PATH} fill="#F7931A" />
    </svg>
  );
}

export function EthereumLogo({ compact = false }: SizeProps) {
  return (
    <svg
      viewBox="0 0 256 417"
      className={`pointer-events-none shrink-0 select-none ${compact ? 'h-[18px] w-auto' : 'h-6 w-auto'}`}
      aria-hidden="true"
    >
      <path fill="#C8CEE0" d="M127.9611 0 L125.1661 9.5 V285.168 L127.9611 287.958 L255.9231 212.32 Z" />
      <path fill="#F5F7FA" d="M127.962 0 L0 212.32 L127.962 287.959 V154.158 Z" />
      <path fill="#9BA6C4" d="M127.9611 312.1866 L126.3861 314.1066 V412.3056 L127.9611 416.9066 L255.9991 236.5866 Z" />
      <path fill="#F5F7FA" d="M127.962 416.9052 V312.1852 L0 236.5852 Z" />
      <path fill="#6D7899" d="M127.9611 287.9577 L255.9211 212.3207 L127.9611 154.1587 Z" />
      <path fill="#C1C8DA" d="M0.0009 212.3208 L127.9609 287.9578 V154.1588 Z" />
    </svg>
  );
}

interface PaymentBrandLogosProps {
  method: PaymentMethodId;
  compact?: boolean;
}

export function PaymentBrandLogos({ method, compact = false }: PaymentBrandLogosProps) {
  const gapClass = compact ? 'gap-2' : 'gap-2.5';

  return (
    <span
      className={`pointer-events-none inline-flex shrink-0 select-none items-center ${gapClass}`}
      aria-hidden="true"
    >
      {method === 'paypal' && <PayPalLogo compact={compact} />}
      {method === 'card' && (
        <>
          <VisaLogo compact={compact} />
          <MastercardLogo compact={compact} />
        </>
      )}
      {method === 'crypto' && (
        <>
          <BitcoinLogo compact={compact} />
          <EthereumLogo compact={compact} />
        </>
      )}
    </span>
  );
}
