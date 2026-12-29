import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { buildLocalizedPath, SITE_CONFIG, type Locale, type PageSlug } from '../config/site';
import type { Dictionary } from '../i18n';
import { VeltrixLogo } from './VeltrixLogo';

interface NavbarProps {
  locale: Locale;
  currentPage: PageSlug;
  dict: Dictionary;
  alternatePaths?: Partial<Record<Locale, string>>;
}

export function Navbar({ locale, currentPage, dict, alternatePaths }: NavbarProps) {
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const primaryLinks: { slug: PageSlug; label: string }[] = [
    { slug: 'home', label: dict.nav.home },
    { slug: 'plans', label: dict.nav.plans },
    { slug: 'devices', label: dict.nav.devices },
    { slug: 'guides', label: dict.nav.guides },
    { slug: 'faq', label: dict.nav.faq },
  ];

  const handleLanguageChange = (targetLocale: Locale) => {
    setLangOpen(false);
    setMobileOpen(false);
    const explicitPath = alternatePaths?.[targetLocale];
    navigate(explicitPath ?? buildLocalizedPath(targetLocale, currentPage));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F8FAFC]/[0.08] bg-[#05050C]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to={buildLocalizedPath(locale, 'home')}
          className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          aria-label="VELTRIX Home"
        >
          <VeltrixLogo />
        </Link>

        {/* Zone 2: Primary Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {primaryLinks.map((item) => {
            const isActive = currentPage === item.slug;
            return (
              <Link
                key={item.slug}
                to={buildLocalizedPath(locale, item.slug)}
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded px-1 py-1 ${
                  isActive
                    ? 'text-[#F8FAFC] underline decoration-[#8B5CF6] decoration-[1.5px] underline-offset-8'
                    : 'text-[#B8C0D4] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Language Selector + Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative hidden sm:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              aria-label={dict.nav.languageLabel}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#F8FAFC]/12 bg-[#111124] px-3 text-xs font-medium text-[#F8FAFC]/90 hover:border-[#8B5CF6]/50 hover:text-[#F8FAFC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
            >
              <Globe className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
              <span>{SITE_CONFIG.localeMeta[locale].shortCode}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#8B93AB] transition-transform duration-150 ${
                  langOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={dict.nav.languageLabel}
                className="absolute right-0 mt-2 w-44 rounded-lg border border-[#F8FAFC]/12 bg-[#111124] p-1.5 shadow-2xl"
              >
                {SITE_CONFIG.supportedLocales.map((loc) => {
                  const meta = SITE_CONFIG.localeMeta[loc];
                  const active = loc === locale;
                  return (
                    <button
                      key={loc}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => handleLanguageChange(loc)}
                      className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'bg-[#8B5CF6]/15 text-[#F8FAFC]'
                          : 'text-[#B8C0D4] hover:bg-[#F8FAFC]/[0.06] hover:text-[#F8FAFC]'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="font-mono text-[11px] text-[#8B93AB]">{meta.shortCode}</span>
                        <span>{meta.nativeName}</span>
                      </span>
                      {active && <Check className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            to={buildLocalizedPath(locale, 'plans')}
            className="hidden sm:inline-flex h-10 items-center justify-center rounded-lg bg-[#7C3AED] px-4 text-xs font-semibold text-white shadow-[0_8px_22px_-8px_rgba(124,58,237,0.6)] transition-all duration-150 hover:bg-[#8B5CF6] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
          >
            {dict.nav.getStarted}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#F8FAFC]/12 bg-[#111124] text-[#F8FAFC] hover:border-[#8B5CF6]/45 md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#F8FAFC]/[0.08] bg-[#080814] px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {(
              [
                { slug: 'home', label: dict.nav.home },
                { slug: 'plans', label: dict.nav.plans },
                { slug: 'devices', label: dict.nav.devices },
                { slug: 'how-it-works', label: dict.nav.howItWorks },
                { slug: 'guides', label: dict.nav.guides },
                { slug: 'faq', label: dict.nav.faq },
                { slug: 'contact', label: dict.nav.contact },
              ] as { slug: PageSlug; label: string }[]
            ).map((item) => {
              const active = currentPage === item.slug;
              return (
                <Link
                  key={item.slug}
                  to={buildLocalizedPath(locale, item.slug)}
                  className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#8B5CF6]/15 text-[#F8FAFC]'
                      : 'text-[#B8C0D4] hover:bg-[#F8FAFC]/[0.05] hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-[#F8FAFC]/[0.08] pt-4">
            <p className="mb-2 px-1 text-xs font-medium text-[#8B93AB]">{dict.nav.languageLabel}</p>
            <div className="grid grid-cols-2 gap-2">
              {SITE_CONFIG.supportedLocales.map((loc) => {
                const meta = SITE_CONFIG.localeMeta[loc];
                const active = loc === locale;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => handleLanguageChange(loc)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg border px-3 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/15 text-[#F8FAFC]'
                        : 'border-[#F8FAFC]/10 bg-[#111124] text-[#B8C0D4] hover:text-[#F8FAFC]'
                    }`}
                  >
                    <span>{meta.nativeName}</span>
                    <span className="font-mono text-[11px] text-[#8B93AB]">{meta.shortCode}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-4">
            <Link
              to={buildLocalizedPath(locale, 'plans')}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#7C3AED] px-4 text-sm font-semibold text-white shadow-[0_8px_22px_-8px_rgba(124,58,237,0.6)] hover:bg-[#8B5CF6]"
            >
              {dict.nav.getStarted}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
