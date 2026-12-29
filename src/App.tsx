import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { Layout } from './components/Layout';
import {
  DEVICE_OPTION_IDS,
  PAYMENT_METHOD_IDS,
  SITE_CONFIG,
  SUBSCRIPTION_PLANS,
  type CurrencyCode,
  type DeviceOptionId,
  type Locale,
  type PageSlug,
  type PaymentMethodId,
  type PlanId,
  type PlayerOptionId,
} from './config/site';
import { getDictionary, isSupportedLocale } from './i18n';
import { ContactPage } from './pages/ContactPage';
import { DevicesPage } from './pages/DevicesPage';
import { FaqPage } from './pages/FaqPage';
import { GuideArticlePage } from './pages/GuideArticlePage';
import { GuidesIndexPage } from './pages/GuidesIndexPage';
import { HomePage } from './pages/HomePage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { LegalPage } from './pages/LegalPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrderDetailsPage } from './pages/OrderDetailsPage';
import { OrderDevicePlayerPage } from './pages/OrderDevicePlayerPage';
import { OrderPaymentPage } from './pages/OrderPaymentPage';
import { PlansPage } from './pages/PlansPage';
import {
  getGuideAlternatePaths,
  getGuideById,
  getGuideBySlug,
  getGuidesIndexAlternatePaths,
  getPublishedGuidesForLocale,
} from './content/guides/registry';
import type { FaqItem } from './i18n/types';
import {
  detectVisitorCountry,
  isSupportedCurrency,
} from './utils/currency';
import { INITIAL_ORDER_DRAFT, type OrderDraft } from './utils/orderFormatting';
import type { ArticleSeoInput } from './utils/seo';

const ORDER_STORAGE_KEY = 'veltrix_order_state';
const CURRENCY_PREF_STORAGE_KEY = 'veltrix_currency_pref_v1';

const VALID_PLAYER_IDS: ReadonlySet<PlayerOptionId> = new Set<PlayerOptionId>([
  'ibo_player',
  'hot_player',
  'smart_iptv',
  'smartone_iptv',
  'set_iptv',
  'tivimate',
  'iptv_smarters_pro',
  'xciptv',
  'ott_navigator',
  'smarters_player_lite',
  'gse_smart_iptv',
  'iptvx',
  'vlc_media_player',
  'kodi',
  'other',
  'need_assistance',
]);

export type CurrencySource = 'manual' | 'auto' | 'default';

interface PersistedOrderState {
  selectedPlanId: PlanId | null;
  draft: OrderDraft;
}

interface StoredCurrencyPreference {
  currency: CurrencyCode;
  source: 'manual';
}

function loadManualCurrencyPreference(): CurrencyCode | null {
  try {
    const raw = window.localStorage.getItem(CURRENCY_PREF_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredCurrencyPreference> | null;
    if (parsed?.source === 'manual' && isSupportedCurrency(parsed.currency)) {
      return parsed.currency;
    }
    return null;
  } catch {
    return null;
  }
}

function saveManualCurrencyPreference(currency: CurrencyCode): void {
  try {
    const payload: StoredCurrencyPreference = { currency, source: 'manual' };
    window.localStorage.setItem(CURRENCY_PREF_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // localStorage may be unavailable in strict privacy contexts
  }
}

function getDefaultOrderState(): PersistedOrderState {
  return {
    selectedPlanId: null,
    draft: { ...INITIAL_ORDER_DRAFT },
  };
}

function loadPersistedOrderState(): PersistedOrderState {
  const fallback = getDefaultOrderState();
  try {
    const raw = window.sessionStorage.getItem(ORDER_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedOrderState> | null;
    if (!parsed || typeof parsed !== 'object') return fallback;

    const selectedPlanId: PlanId | null =
      typeof parsed.selectedPlanId === 'string' &&
      SUBSCRIPTION_PLANS.some((p) => p.id === parsed.selectedPlanId)
        ? (parsed.selectedPlanId as PlanId)
        : null;

    const rawDraft =
      parsed.draft && typeof parsed.draft === 'object'
        ? (parsed.draft as Partial<OrderDraft>)
        : {};

    const deviceId: DeviceOptionId | null =
      typeof rawDraft.deviceId === 'string' &&
      DEVICE_OPTION_IDS.includes(rawDraft.deviceId as DeviceOptionId)
        ? (rawDraft.deviceId as DeviceOptionId)
        : null;

    const playerMode: OrderDraft['playerMode'] =
      rawDraft.playerMode === 'has_player' || rawDraft.playerMode === 'need_assistance'
        ? rawDraft.playerMode
        : null;

    const playerOptionId: PlayerOptionId | null =
      typeof rawDraft.playerOptionId === 'string' &&
      VALID_PLAYER_IDS.has(rawDraft.playerOptionId as PlayerOptionId)
        ? (rawDraft.playerOptionId as PlayerOptionId)
        : null;

    const paymentMethod: PaymentMethodId | null =
      typeof rawDraft.paymentMethod === 'string' &&
      PAYMENT_METHOD_IDS.includes(rawDraft.paymentMethod as PaymentMethodId)
        ? (rawDraft.paymentMethod as PaymentMethodId)
        : null;

    return {
      selectedPlanId,
      draft: {
        deviceId,
        deviceModel: typeof rawDraft.deviceModel === 'string' ? rawDraft.deviceModel : '',
        playerMode,
        playerOptionId,
        customPlayerName:
          typeof rawDraft.customPlayerName === 'string' ? rawDraft.customPlayerName : '',
        fullName: typeof rawDraft.fullName === 'string' ? rawDraft.fullName : '',
        countryId: typeof rawDraft.countryId === 'string' ? rawDraft.countryId : '',
        whatsappNumber:
          typeof rawDraft.whatsappNumber === 'string' ? rawDraft.whatsappNumber : '',
        email: typeof rawDraft.email === 'string' ? rawDraft.email : '',
        paymentMethod,
        consentAccepted: Boolean(rawDraft.consentAccepted),
      },
    };
  } catch {
    return fallback;
  }
}

interface LocalizedRouteShellProps {
  page: PageSlug;
  currency: CurrencyCode;
  currencySource: CurrencySource;
  detectedCountryCode: string | null;
  onCurrencyChange: (next: CurrencyCode) => void;
  selectedPlanId: PlanId | null;
  onSelectPlan: (id: PlanId) => void;
  draft: OrderDraft;
  onUpdateDraft: (updater: (prev: OrderDraft) => OrderDraft) => void;
}

function LocalizedRouteShell({
  page,
  currency,
  currencySource,
  detectedCountryCode,
  onCurrencyChange,
  selectedPlanId,
  onSelectPlan,
  draft,
  onUpdateDraft,
}: LocalizedRouteShellProps) {
  const { lang } = useParams<{ lang: string }>();

  if (!isSupportedLocale(lang)) {
    return <Navigate to={`/${SITE_CONFIG.defaultLocale}/`} replace />;
  }

  const locale: Locale = lang;
  const dict = getDictionary(locale);
  const isEmptyGuidesIndex =
    page === 'guides' && getPublishedGuidesForLocale(locale).length === 0;
  const alternatePaths = page === 'guides' ? getGuidesIndexAlternatePaths() : undefined;
  const robotsOverride = isEmptyGuidesIndex ? 'noindex, follow' : undefined;

  return (
    <Layout
      locale={locale}
      currentPage={page}
      dict={dict}
      currency={currency}
      onCurrencyChange={onCurrencyChange}
      alternatePaths={alternatePaths}
      robotsOverride={robotsOverride}
    >
      {page === 'home' && (
        <HomePage
          locale={locale}
          dict={dict}
          currency={currency}
          currencySource={currencySource}
          detectedCountryCode={detectedCountryCode}
          onCurrencyChange={onCurrencyChange}
          selectedPlanId={selectedPlanId}
          onSelectPlan={onSelectPlan}
        />
      )}
      {page === 'plans' && (
        <PlansPage
          locale={locale}
          dict={dict}
          currency={currency}
          currencySource={currencySource}
          detectedCountryCode={detectedCountryCode}
          onCurrencyChange={onCurrencyChange}
          selectedPlanId={selectedPlanId}
          onSelectPlan={onSelectPlan}
        />
      )}
      {page === 'order/device-player' && (
        <OrderDevicePlayerPage
          locale={locale}
          dict={dict}
          currency={currency}
          selectedPlanId={selectedPlanId}
          draft={draft}
          onUpdateDraft={onUpdateDraft}
        />
      )}
      {page === 'order/details' && (
        <OrderDetailsPage
          locale={locale}
          dict={dict}
          currency={currency}
          onCurrencyChange={onCurrencyChange}
          selectedPlanId={selectedPlanId}
          draft={draft}
          onUpdateDraft={onUpdateDraft}
        />
      )}
      {page === 'order/payment' && (
        <OrderPaymentPage
          locale={locale}
          dict={dict}
          currency={currency}
          selectedPlanId={selectedPlanId}
          draft={draft}
          onUpdateDraft={onUpdateDraft}
        />
      )}
      {page === 'order/confirmation' && (
        <OrderConfirmationPage
          locale={locale}
          dict={dict}
          currency={currency}
          onCurrencyChange={onCurrencyChange}
          selectedPlanId={selectedPlanId}
          draft={draft}
          onUpdateDraft={onUpdateDraft}
        />
      )}
      {page === 'devices' && <DevicesPage locale={locale} dict={dict} />}
      {page === 'how-it-works' && <HowItWorksPage locale={locale} dict={dict} />}
      {page === 'faq' && <FaqPage locale={locale} dict={dict} />}
      {page === 'guides' && <GuidesIndexPage locale={locale} dict={dict} />}
      {page === 'contact' && <ContactPage locale={locale} dict={dict} />}
      {page === 'privacy' && <LegalPage locale={locale} dict={dict} type="privacy" />}
      {page === 'terms' && <LegalPage locale={locale} dict={dict} type="terms" />}
    </Layout>
  );
}

interface GuideArticleRouteShellProps {
  currency: CurrencyCode;
  onCurrencyChange: (next: CurrencyCode) => void;
}

function GuideArticleRouteShell({ currency, onCurrencyChange }: GuideArticleRouteShellProps) {
  const { lang, slug } = useParams<{ lang: string; slug: string }>();
  const [visibleFaqs, setVisibleFaqs] = useState<FaqItem[]>([]);

  if (!isSupportedLocale(lang)) {
    return <Navigate to={`/${SITE_CONFIG.defaultLocale}/guides/`} replace />;
  }

  const locale: Locale = lang;
  const dict = getDictionary(locale);
  const summary = slug ? getGuideBySlug(locale, slug) : undefined;

  if (!summary) {
    return <Navigate to={`/${locale}/guides/`} replace />;
  }

  const entry = getGuideById(summary.id);
  const alternatePaths = entry ? getGuideAlternatePaths(entry) : { [locale]: summary.path };

  const articleSeo: ArticleSeoInput = {
    title: summary.meta.seoTitle,
    description: summary.meta.description,
    keywords: summary.meta.keywords,
    canonicalPath: summary.path,
    breadcrumbLabel: summary.meta.breadcrumbLabel,
    publishedAt: summary.publishedAt,
    updatedAt: summary.updatedAt,
    alternatePaths,
    visibleFaqItems: visibleFaqs,
  };

  return (
    <Layout
      locale={locale}
      currentPage="guides"
      dict={dict}
      currency={currency}
      onCurrencyChange={onCurrencyChange}
      articleSeo={articleSeo}
      alternatePaths={alternatePaths}
    >
      <GuideArticlePage
        locale={locale}
        dict={dict}
        summary={summary}
        onFaqsLoaded={setVisibleFaqs}
      />
    </Layout>
  );
}

export default function App() {
  const [orderState, setOrderState] = useState<PersistedOrderState>(() =>
    loadPersistedOrderState()
  );

  const [currencyState, setCurrencyState] = useState<{
    currency: CurrencyCode;
    source: CurrencySource;
    detectedCountryCode: string | null;
  }>(() => {
    const manual = loadManualCurrencyPreference();
    if (manual) {
      return { currency: manual, source: 'manual', detectedCountryCode: null };
    }
    return {
      currency: SITE_CONFIG.currency.defaultCurrency,
      source: 'default',
      detectedCountryCode: null,
    };
  });

  useEffect(() => {
    try {
      window.sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orderState));
    } catch {
      // sessionStorage may be unavailable in strict privacy contexts
    }
  }, [orderState]);

  useEffect(() => {
    let active = true;

    detectVisitorCountry().then((geo) => {
      if (!active) return;
      setCurrencyState((prev) => {
        // Never overwrite an explicit manual currency selection.
        if (prev.source === 'manual') {
          return { ...prev, detectedCountryCode: geo.countryCode };
        }
        return {
          currency: geo.currency,
          source: geo.source === 'ip_api' ? 'auto' : 'default',
          detectedCountryCode: geo.countryCode,
        };
      });
    });

    return () => {
      active = false;
    };
  }, []);

  const handleCurrencyChange = (next: CurrencyCode) => {
    if (!isSupportedCurrency(next)) return;
    saveManualCurrencyPreference(next);
    setCurrencyState((prev) => ({
      ...prev,
      currency: next,
      source: 'manual',
    }));
  };

  const handleSelectPlan = (id: PlanId) => {
    setOrderState((prev) => ({ ...prev, selectedPlanId: id }));
  };

  const handleUpdateDraft = (updater: (prev: OrderDraft) => OrderDraft) => {
    setOrderState((prev) => ({ ...prev, draft: updater(prev.draft) }));
  };

  const renderShell = (page: PageSlug) => (
    <LocalizedRouteShell
      page={page}
      currency={currencyState.currency}
      currencySource={currencyState.source}
      detectedCountryCode={currencyState.detectedCountryCode}
      onCurrencyChange={handleCurrencyChange}
      selectedPlanId={orderState.selectedPlanId}
      onSelectPlan={handleSelectPlan}
      draft={orderState.draft}
      onUpdateDraft={handleUpdateDraft}
    />
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={`/${SITE_CONFIG.defaultLocale}/`} replace />} />
        <Route path="/:lang" element={renderShell('home')} />
        <Route path="/:lang/" element={renderShell('home')} />
        <Route path="/:lang/plans" element={renderShell('plans')} />
        <Route path="/:lang/order/device-player" element={renderShell('order/device-player')} />
        <Route path="/:lang/order/details" element={renderShell('order/details')} />
        <Route path="/:lang/order/payment" element={renderShell('order/payment')} />
        <Route path="/:lang/order/confirmation" element={renderShell('order/confirmation')} />
        <Route path="/:lang/devices" element={renderShell('devices')} />
        <Route path="/:lang/how-it-works" element={renderShell('how-it-works')} />
        <Route path="/:lang/faq" element={renderShell('faq')} />
        <Route path="/:lang/guides" element={renderShell('guides')} />
        <Route path="/:lang/guides/" element={renderShell('guides')} />
        <Route
          path="/:lang/guides/:slug"
          element={
            <GuideArticleRouteShell
              currency={currencyState.currency}
              onCurrencyChange={handleCurrencyChange}
            />
          }
        />
        <Route path="/:lang/contact" element={renderShell('contact')} />
        <Route path="/:lang/privacy" element={renderShell('privacy')} />
        <Route path="/:lang/terms" element={renderShell('terms')} />
        <Route path="*" element={<Navigate to={`/${SITE_CONFIG.defaultLocale}/`} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
