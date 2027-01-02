import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  HelpCircle,
  Laptop,
  Monitor,
  Smartphone,
  Tv,
} from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { OrderProgressIndicator } from '../components/OrderProgressIndicator';
import {
  buildLocalizedPath,
  DEVICE_OPTION_IDS,
  getPlayersForDevice,
  SUBSCRIPTION_PLANS,
  type CurrencyCode,
  type DeviceOptionId,
  type Locale,
  type PlanId,
  type PlayerOptionId,
} from '../config/site';
import type { Dictionary } from '../i18n';
import { pushDataLayerEvent } from '../utils/analytics';
import { formatResolvedPlanPrice } from '../utils/currency';
import type { OrderDraft } from '../utils/orderFormatting';

interface OrderDevicePlayerPageProps {
  locale: Locale;
  dict: Dictionary;
  currency: CurrencyCode;
  selectedPlanId: PlanId | null;
  draft: OrderDraft;
  onUpdateDraft: (updater: (prev: OrderDraft) => OrderDraft) => void;
}

function getDeviceIcon(id: DeviceOptionId) {
  switch (id) {
    case 'samsung_tv':
    case 'lg_tv':
    case 'android_tv':
    case 'fire_stick':
      return Tv;
    case 'apple_devices':
      return Smartphone;
    case 'windows_mac':
      return Laptop;
    default:
      return Monitor;
  }
}

export function OrderDevicePlayerPage({
  locale,
  dict,
  currency,
  selectedPlanId,
  draft,
  onUpdateDraft,
}: OrderDevicePlayerPageProps) {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const selectedPlan = SUBSCRIPTION_PLANS.find((p) => p.id === selectedPlanId) ?? null;

  if (!selectedPlan) {
    return <Navigate to={buildLocalizedPath(locale, 'plans')} replace />;
  }

  const planCopy = dict.plans.planDetails[selectedPlan.id];
  const {
    resolved: resolvedPrice,
    formattedWithCode: formattedPrice,
  } = formatResolvedPlanPrice(selectedPlan, currency, locale);
  const devicePlayers = getPlayersForDevice(draft.deviceId);
  const selectedDeviceLabel = draft.deviceId ? dict.orderForm.step1.devices[draft.deviceId] : '';

  const handleSelectDevice = (id: DeviceOptionId) => {
    const validPlayers = getPlayersForDevice(id);
    onUpdateDraft((prev) => {
      const keepPlayer =
        prev.playerMode === 'need_assistance' ||
        (prev.playerOptionId !== null && validPlayers.some((p) => p.id === prev.playerOptionId));
      return {
        ...prev,
        deviceId: id,
        playerMode: keepPlayer ? prev.playerMode : null,
        playerOptionId: keepPlayer ? prev.playerOptionId : null,
        customPlayerName: keepPlayer ? prev.customPlayerName : '',
      };
    });
    setError(null);
  };

  const handleSelectHasPlayerMode = () => {
    onUpdateDraft((prev) => ({
      ...prev,
      playerMode: 'has_player',
      playerOptionId: prev.playerOptionId === 'need_assistance' ? null : prev.playerOptionId,
    }));
    setError(null);
  };

  const handleSelectPlayerApp = (playerId: PlayerOptionId) => {
    onUpdateDraft((prev) => ({
      ...prev,
      playerMode: 'has_player',
      playerOptionId: playerId,
      customPlayerName: playerId === 'other' ? prev.customPlayerName : '',
    }));
    setError(null);
  };

  const handleSelectNeedAssistance = () => {
    onUpdateDraft((prev) => ({
      ...prev,
      playerMode: 'need_assistance',
      playerOptionId: 'need_assistance',
      customPlayerName: '',
    }));
    setError(null);
  };

  const handleContinue = () => {
    if (!draft.deviceId) {
      setError(dict.orderForm.validation.selectDevice);
      return;
    }
    if (!draft.playerOptionId) {
      setError(dict.orderForm.validation.selectPlayerChoice);
      return;
    }
    if (draft.playerOptionId === 'other' && !draft.customPlayerName.trim()) {
      setError(dict.orderForm.validation.enterPlayerName);
      return;
    }

    setError(null);
    pushDataLayerEvent('begin_checkout', {
      plan_id: selectedPlan.id,
      value: resolvedPrice.amount,
      currency: resolvedPrice.currency,
      device_id: draft.deviceId,
      player_id: draft.playerOptionId,
      locale,
      source_page: 'order/device-player',
    });
    navigate(buildLocalizedPath(locale, 'order/details'));
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 pb-20 sm:px-6">
      <Breadcrumbs locale={locale} page="order/device-player" dict={dict} />
      <OrderProgressIndicator locale={locale} dict={dict} currentStep={2} />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl glass-surface-elevated p-6 sm:p-8 lg:p-10 shadow-2xl space-y-8"
      >
        {/* Compact Selected Plan Summary */}
        <div className="flex flex-col gap-3 rounded-lg border border-[#8B5CF6]/30 bg-[#090916] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span className="text-xs font-medium text-[#8B5CF6]">
              {dict.orderForm.selectedPlanPrefix}:
            </span>
            <p className="font-display text-base font-semibold text-[#F8FAFC] sm:text-lg">
              {planCopy.name} —{' '}
              <span className="font-mono font-semibold text-[#C084FC] tabular-nums">
                {formattedPrice}
              </span>
            </p>
            <span className="text-xs text-[#8B93AB]">· {planCopy.durationLabel}</span>
          </div>

          <Link
            to={buildLocalizedPath(locale, 'plans')}
            className="inline-flex min-h-[36px] items-center self-start rounded-lg border border-[#F8FAFC]/15 px-3 text-xs font-medium text-[#F8FAFC] hover:border-[#8B5CF6]/60 hover:text-[#C084FC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] sm:self-auto"
          >
            {dict.orderForm.changePlanLabel}
          </Link>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {/* Device Selection */}
        <div className="space-y-5">
          <div>
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {dict.orderForm.step1.question}
            </h1>
            <p className="mt-1.5 text-sm text-zinc-400">{dict.orderForm.step1.helper}</p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DEVICE_OPTION_IDS.map((id) => {
              const Icon = getDeviceIcon(id);
              const selected = draft.deviceId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelectDevice(id)}
                  aria-pressed={selected}
                  className={`flex min-h-[54px] items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                    selected
                      ? 'border-[#8B5CF6] bg-[#8B5CF6]/12 text-[#F8FAFC]'
                      : 'border-[#F8FAFC]/10 bg-[#0F0F20] text-[#B8C0D4] hover:border-[#F8FAFC]/25 hover:text-[#F8FAFC]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${selected ? 'text-[#8B5CF6]' : 'text-[#8B93AB]'}`}
                    aria-hidden="true"
                  />
                  <span className="flex-1">{dict.orderForm.step1.devices[id]}</span>
                  {selected && <Check className="h-4 w-4 shrink-0 text-[#8B5CF6]" aria-hidden="true" />}
                </button>
              );
            })}
          </div>

          <div>
            <label htmlFor="device-model" className="block text-sm font-medium text-[#F8FAFC]/90">
              {dict.orderForm.step1.deviceModelLabel}
            </label>
            <input
              id="device-model"
              type="text"
              maxLength={100}
              value={draft.deviceModel}
              onChange={(e) =>
                onUpdateDraft((prev) => ({ ...prev, deviceModel: e.target.value }))
              }
              placeholder={dict.orderForm.step1.deviceModelPlaceholder}
              className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#080814] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#8B93AB] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
            />
          </div>
        </div>

        {/* Dynamic IPTV Player Selection (appears after device selection) */}
        {draft.deviceId && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 border-t border-white/[0.08] pt-8"
          >
            <div>
              <h2 className="font-display text-xl font-semibold text-white">
                {dict.orderForm.step2.question}
              </h2>
              <p className="mt-1.5 text-sm text-zinc-400">
                {dict.orderForm.step2.helperForDevice.replace('{device}', selectedDeviceLabel)}
              </p>
            </div>

            {/* Mode 1: I already have an IPTV player + Compatible Apps */}
            <div
              className={`rounded-xl border p-4 sm:p-5 transition-colors ${
                draft.playerMode === 'has_player'
                  ? 'border-[#8B5CF6]/55 bg-[#8B5CF6]/[0.05]'
                  : 'border-[#F8FAFC]/10 bg-[#0C0C1A]'
              }`}
            >
              <button
                type="button"
                onClick={handleSelectHasPlayerMode}
                aria-pressed={draft.playerMode === 'has_player'}
                className="flex w-full items-center justify-between gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-lg"
              >
                <div>
                  <span className="block text-sm font-semibold text-[#F8FAFC]">
                    {dict.orderForm.step2.alreadyHavePlayer}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#8B93AB]">
                    {dict.orderForm.step2.alreadyHavePlayerHelper}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                    draft.playerMode === 'has_player'
                      ? 'border-[#8B5CF6] bg-[#7C3AED] text-white'
                      : 'border-[#F8FAFC]/25 bg-transparent'
                  }`}
                >
                  {draft.playerMode === 'has_player' && <Check className="h-2.5 w-2.5" />}
                </span>
              </button>

              <div
                role="radiogroup"
                aria-label={dict.orderForm.step2.question}
                className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {devicePlayers.map((playerOpt) => {
                  const selected =
                    draft.playerMode === 'has_player' && draft.playerOptionId === playerOpt.id;
                  const label = dict.orderForm.step2.options[playerOpt.id];
                  const qualifier = playerOpt.qualifier
                    ? dict.orderForm.step2.qualifiers[playerOpt.qualifier]
                    : null;

                  return (
                    <button
                      key={playerOpt.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleSelectPlayerApp(playerOpt.id)}
                      className={`flex min-h-[52px] items-center justify-between gap-3 rounded-lg border px-3.5 py-2.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                        selected
                          ? 'border-[#8B5CF6] bg-[#8B5CF6]/15 text-[#F8FAFC]'
                          : 'border-[#F8FAFC]/10 bg-[#111124] text-[#B8C0D4] hover:border-[#F8FAFC]/25 hover:text-[#F8FAFC]'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="block text-sm font-medium">{label}</span>
                        {qualifier && (
                          <span className="mt-0.5 block text-[11px] text-[#8B93AB]">
                            ({qualifier})
                          </span>
                        )}
                      </div>
                      <span
                        aria-hidden="true"
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? 'border-[#8B5CF6] bg-[#7C3AED] text-white'
                            : 'border-[#F8FAFC]/25 bg-transparent'
                        }`}
                      >
                        {selected && <Check className="h-2.5 w-2.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {draft.playerMode === 'has_player' && draft.playerOptionId === 'other' && (
                <div className="mt-4">
                  <label htmlFor="custom-player-name" className="block text-sm font-medium text-[#F8FAFC]/90">
                    {dict.orderForm.step2.customPlayerLabel} *
                  </label>
                  <input
                    id="custom-player-name"
                    type="text"
                    maxLength={80}
                    value={draft.customPlayerName}
                    onChange={(e) => {
                      onUpdateDraft((prev) => ({ ...prev, customPlayerName: e.target.value }));
                      setError(null);
                    }}
                    placeholder={dict.orderForm.step2.customPlayerPlaceholder}
                    className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#05050C] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#8B93AB] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
                  />
                </div>
              )}
            </div>

            {/* Mode 2: I don't have a player yet – I need assistance. */}
            <button
              type="button"
              role="radio"
              aria-checked={draft.playerOptionId === 'need_assistance'}
              onClick={handleSelectNeedAssistance}
              className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-lg border px-4 py-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                draft.playerOptionId === 'need_assistance'
                  ? 'border-[#8B5CF6] bg-[#8B5CF6]/12 text-[#F8FAFC]'
                  : 'border-[#F8FAFC]/10 bg-[#0F0F20] text-[#F8FAFC]/90 hover:border-[#F8FAFC]/25 hover:text-[#F8FAFC]'
              }`}
            >
              <span className="text-sm font-medium">
                {dict.orderForm.step2.options.need_assistance}
              </span>
              <span
                aria-hidden="true"
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                  draft.playerOptionId === 'need_assistance'
                    ? 'border-[#8B5CF6] bg-[#7C3AED] text-white'
                    : 'border-[#F8FAFC]/25 bg-transparent'
                }`}
              >
                {draft.playerOptionId === 'need_assistance' && <Check className="h-2.5 w-2.5" />}
              </span>
            </button>

            {draft.playerOptionId === 'need_assistance' && (
              <div className="rounded-lg border border-[#8B5CF6]/30 bg-[#8B5CF6]/[0.07] p-4 text-sm text-[#F8FAFC]/90 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold text-[#F8FAFC]">
                  <HelpCircle className="h-4 w-4 text-[#8B5CF6] shrink-0" aria-hidden="true" />
                  <span>{dict.orderForm.step2.assistanceNoticeTitle}</span>
                </div>
                <p className="text-[#B8C0D4] leading-relaxed">{dict.orderForm.step2.assistanceNoticeBody}</p>
              </div>
            )}

            <p className="text-xs text-[#8B93AB]">{dict.orderForm.step2.noAutoInstallNote}</p>
          </motion.div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between gap-4 border-t border-[#F8FAFC]/[0.08] pt-6">
          <Link
            to={buildLocalizedPath(locale, 'plans')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#F8FAFC]/15 bg-transparent px-5 py-2.5 text-sm font-medium text-[#B8C0D4] hover:border-[#8B5CF6]/55 hover:text-[#F8FAFC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{dict.orderForm.step1.backButton}</span>
          </Link>

          <button
            type="button"
            onClick={handleContinue}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] hover:bg-[#8B5CF6] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C084FC]"
          >
            <span>{dict.orderForm.step2.nextButton}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
