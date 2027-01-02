import { Link } from 'react-router-dom';
import {
  buildLocalizedPath,
  SITE_CONFIG,
  type CurrencyCode,
  type Locale,
  type PageSlug,
} from '../config/site';
import type { Dictionary } from '../i18n';
import { CurrencySelector } from './CurrencySelector';
import { VeltrixLogo } from './VeltrixLogo';
import { WhatsAppCtaButton } from './WhatsAppCtaButton';

interface FooterProps {
  locale: Locale;
  currentPage: PageSlug;
  dict: Dictionary;
  currency: CurrencyCode;
  onCurrencyChange: (next: CurrencyCode) => void;
  alternatePaths?: Partial<Record<Locale, string>>;
}

export function Footer({
  locale,
  currentPage,
  dict,
  currency,
  onCurrencyChange,
  alternatePaths,
}: FooterProps) {
  const navLinks: { slug: PageSlug; label: string }[] = [
    { slug: 'home', label: dict.nav.home },
    { slug: 'plans', label: dict.nav.plans },
    { slug: 'devices', label: dict.nav.devices },
    { slug: 'how-it-works', label: dict.nav.howItWorks },
    { slug: 'guides', label: dict.nav.guides },
    { slug: 'faq', label: dict.nav.faq },
    { slug: 'contact', label: dict.nav.contact },
  ];

  return (
    <footer className="relative bg-[#04040A]">
      {/* Subtle electric-violet hairline divider */}
      <div aria-hidden="true" className="violet-rule h-px w-full" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-4 space-y-4">
            <Link
              to={buildLocalizedPath(locale, 'home')}
              className="inline-block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <VeltrixLogo />
            </Link>
            <p className="text-sm font-medium text-[#F8FAFC]">{dict.brand.tagline}</p>
            <p className="text-sm leading-relaxed text-[#B8C0D4]">{dict.brand.licensedNote}</p>
            <p className="text-xs leading-relaxed text-[#8B93AB]">{dict.footer.marketsServed}</p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#8B5CF6]">
              {dict.footer.navigationHeading}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((item) => (
                <li key={item.slug}>
                  <Link
                    to={buildLocalizedPath(locale, item.slug)}
                    className="text-sm text-[#B8C0D4] hover:text-[#F8FAFC] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Languages */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[#8B5CF6]">
              {dict.footer.languagesHeading}
            </h3>
            <ul className="space-y-2.5">
              {SITE_CONFIG.supportedLocales.map((loc) => {
                const meta = SITE_CONFIG.localeMeta[loc];
                const isCurrent = loc === locale;
                return (
                  <li key={loc}>
                    <Link
                      to={alternatePaths?.[loc] ?? buildLocalizedPath(loc, currentPage)}
                      className={`text-sm transition-colors ${
                        isCurrent ? 'font-medium text-[#F8FAFC]' : 'text-[#B8C0D4] hover:text-[#F8FAFC]'
                      }`}
                    >
                      {meta.nativeName} ({meta.shortCode})
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="md:col-span-3 space-y-6">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#8B5CF6]">
                {dict.footer.legalHeading}
              </h3>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    to={buildLocalizedPath(locale, 'privacy')}
                    className="text-sm text-[#B8C0D4] hover:text-[#F8FAFC] transition-colors"
                  >
                    {dict.footer.privacyPolicy}
                  </Link>
                </li>
                <li>
                  <Link
                    to={buildLocalizedPath(locale, 'terms')}
                    className="text-sm text-[#B8C0D4] hover:text-[#F8FAFC] transition-colors"
                  >
                    {dict.footer.termsConditions}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-semibold tracking-wide text-[#8B5CF6]">
                {dict.footer.contactHeading}
              </h3>
              <WhatsAppCtaButton
                label={dict.supportSection.ctaButton}
                size="sm"
                location="footer"
                locale={locale}
              />
              {SITE_CONFIG.contact.supportEmail && (
                <p className="text-xs text-[#8B93AB]">{SITE_CONFIG.contact.supportEmail}</p>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#F8FAFC]/[0.08] pt-6 text-xs text-[#8B93AB] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {dict.brand.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <CurrencySelector
              id="footer-currency-select"
              currency={currency}
              onCurrencyChange={onCurrencyChange}
              label={dict.plans.currencyLabel}
              compact
            />
            <span className="hidden sm:inline">{dict.brand.tagline}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
