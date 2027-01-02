import { SITE_CONFIG, type Locale } from '../config/site';
import { pushDataLayerEvent, type WhatsAppLinkLocation } from '../utils/analytics';

interface WhatsAppIconProps {
  className?: string;
}

export function WhatsAppIcon({ className = 'h-4 w-4' }: WhatsAppIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.97.58 3.88 1.68 5.51L2 22l4.72-1.76a9.87 9.87 0 0 0 5.32 1.54h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.76 14.07c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .39.01.56.01.18 0 .42-.07.66.5.24.59.83 2.02.9 2.17.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.31.39-.44.52-.15.15-.3.31-.13.61.18.3.78 1.29 1.67 2.09 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.17 1.4Z" />
    </svg>
  );
}

interface WhatsAppCtaButtonProps {
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
  location?: WhatsAppLinkLocation;
  locale?: Locale;
}

export function WhatsAppCtaButton({
  label = 'Contact Us on WhatsApp',
  size = 'md',
  className = '',
  location = 'direct_whatsapp',
  locale,
}: WhatsAppCtaButtonProps) {
  const sizeClasses =
    size === 'sm'
      ? 'min-h-[42px] px-4 py-2 text-xs sm:text-sm'
      : 'min-h-[46px] px-6 py-3 text-sm';

  const handleClick = () => {
    pushDataLayerEvent('whatsapp_click', {
      link_location: location,
      locale,
    });
  };

  return (
    <a
      href={SITE_CONFIG.whatsapp.baseUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#1FA855] to-[#168A45] font-semibold text-white shadow-lg shadow-emerald-950/35 ring-1 ring-emerald-400/35 transition-all duration-150 hover:from-[#25BE62] hover:to-[#19994D] hover:scale-[1.01] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${sizeClasses} ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
