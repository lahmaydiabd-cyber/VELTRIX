import { useEffect, type ReactNode } from 'react';
import { type CurrencyCode, type Locale, type PageSlug } from '../config/site';
import type { Dictionary } from '../i18n';
import { Footer } from './Footer';
import { Navbar } from './Navbar';
import { SeoHead } from './SeoHead';

interface LayoutProps {
  locale: Locale;
  currentPage: PageSlug;
  dict: Dictionary;
  currency: CurrencyCode;
  onCurrencyChange: (next: CurrencyCode) => void;
  children: ReactNode;
}

export function Layout({
  locale,
  currentPage,
  dict,
  currency,
  onCurrencyChange,
  children,
}: LayoutProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentPage, locale]);

  const visibleFaqCount =
    currentPage === 'faq'
      ? dict.faqSection.items.length
      : currentPage === 'home' || currentPage === 'how-it-works'
        ? 4
        : 0;

  return (
    <div className="min-h-screen flex flex-col bg-[#05050C] text-[#F8FAFC]">
      <SeoHead
        locale={locale}
        page={currentPage}
        dict={dict}
        currency={currency}
        visibleFaqCount={visibleFaqCount}
      />
      <Navbar locale={locale} currentPage={currentPage} dict={dict} />
      <main className="flex-1">{children}</main>
      <Footer
        locale={locale}
        currentPage={currentPage}
        dict={dict}
        currency={currency}
        onCurrencyChange={onCurrencyChange}
      />
    </div>
  );
}
