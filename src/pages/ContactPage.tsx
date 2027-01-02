import { AlertCircle, Clock, ExternalLink, Globe, Mail } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WhatsAppCtaButton, WhatsAppIcon } from '../components/WhatsAppCtaButton';
import { SITE_CONFIG, TARGET_MARKETS, type Locale } from '../config/site';
import type { Dictionary } from '../i18n';
import { pushDataLayerEvent } from '../utils/analytics';
import {
  buildWhatsAppUrl,
  getCountryName,
  openExternalWhatsAppLink,
  sanitizeField,
} from '../utils/orderFormatting';

interface ContactPageProps {
  locale: Locale;
  dict: Dictionary;
}

export function ContactPage({ locale, dict }: ContactPageProps) {
  const [name, setName] = useState('');
  const [countryId, setCountryId] = useState('');
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openedUrl, setOpenedUrl] = useState<string | null>(null);

  const activeTopic = dict.contactPage.topicOptions.includes(topic)
    ? topic
    : dict.contactPage.topicOptions[0] ?? '';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError(dict.orderForm.validation.fullNameMinLength);
      return;
    }
    if (!countryId) {
      setError(dict.orderForm.validation.countryRequired);
      return;
    }
    if (!consent) {
      setError(dict.orderForm.validation.consentRequired);
      return;
    }

    const formatted = [
      'VELTRIX SUPPORT INQUIRY',
      '',
      `Name: ${sanitizeField(name)}`,
      `Country: ${getCountryName(countryId, locale)}`,
      `Language: ${dict.languageNameEnglish}`,
      `Topic: ${sanitizeField(activeTopic)}`,
      ...(message.trim() ? ['', `Message: ${sanitizeField(message)}`] : []),
    ].join('\n');

    const url = buildWhatsAppUrl(formatted);
    setOpenedUrl(url);
    pushDataLayerEvent('whatsapp_contact_submit', {
      lead_type: 'contact_inquiry',
      country_id: countryId,
      locale,
      source_page: 'contact',
    });
    openExternalWhatsAppLink(url);
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 pb-20 sm:px-6">
      <Breadcrumbs locale={locale} page="contact" dict={dict} />

      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.06em] text-[#8B5CF6]">
          {dict.contactPage.kicker}
        </p>
        <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F8FAFC] sm:text-4xl">
          {dict.contactPage.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#B8C0D4]">
          {dict.contactPage.subtitle}
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Support Info */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[#8B5CF6]/25 bg-[#0F0F20] p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-3">
              <WhatsAppIcon className="h-5 w-5 text-emerald-400" />
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                {dict.contactPage.directWhatsappTitle}
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[#B8C0D4]">
              {dict.contactPage.directWhatsappBody}
            </p>
            <div>
              <WhatsAppCtaButton
                label={dict.contactPage.directWhatsappButton}
                location="contact_page"
                locale={locale}
              />
            </div>
          </div>

          <div className="rounded-xl border border-[#F8FAFC]/[0.08] bg-[#0F0F20] p-6 space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-zinc-400">{dict.contactPage.hoursLabel}</p>
                <p className="mt-0.5 font-medium text-zinc-200">{SITE_CONFIG.contact.businessHours}</p>
              </div>
            </div>
            {SITE_CONFIG.contact.supportEmail && (
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-zinc-400">{dict.contactPage.emailLabel}</p>
                  <p className="mt-0.5 font-medium text-zinc-200">{SITE_CONFIG.contact.supportEmail}</p>
                </div>
              </div>
            )}
            <div className="flex items-start gap-3">
              <Globe className="mt-0.5 h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs text-zinc-400">{dict.contactPage.languagesLabel}</p>
                <p className="mt-0.5 font-medium text-zinc-200">
                  {SITE_CONFIG.supportedLocales
                    .map((loc) => SITE_CONFIG.localeMeta[loc].nativeName)
                    .join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pre-filled Inquiry Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-xl border border-[#F8FAFC]/[0.08] bg-[#0F0F20] p-6 sm:p-8 lg:col-span-7 space-y-5"
        >
          <div>
            <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
              {dict.contactPage.formTitle}
            </h2>
            <p className="mt-1 text-sm text-[#B8C0D4]">{dict.contactPage.formSubtitle}</p>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-lg border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-[#F8FAFC]/90">
                {dict.contactPage.nameLabel} *
              </label>
              <input
                id="contact-name"
                type="text"
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={dict.orderForm.step3.fullNamePlaceholder}
                className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#080814] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#8B93AB] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
              />
            </div>

            <div>
              <label htmlFor="contact-country" className="block text-sm font-medium text-[#F8FAFC]/90">
                {dict.contactPage.countryLabel} *
              </label>
              <select
                id="contact-country"
                value={countryId}
                onChange={(e) => setCountryId(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#080814] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
              >
                <option value="">{dict.orderForm.step3.countryPlaceholder}</option>
                {TARGET_MARKETS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.names[locale]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="contact-topic" className="block text-sm font-medium text-[#F8FAFC]/90">
              {dict.contactPage.topicLabel}
            </label>
            <select
              id="contact-topic"
              value={activeTopic}
              onChange={(e) => setTopic(e.target.value)}
              className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#080814] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
            >
              {dict.contactPage.topicOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-sm font-medium text-[#F8FAFC]/90">
              {dict.contactPage.messageLabel}
            </label>
            <textarea
              id="contact-message"
              rows={4}
              maxLength={600}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={dict.contactPage.messagePlaceholder}
              className="mt-2 w-full rounded-lg border border-[#F8FAFC]/12 bg-[#080814] px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#8B93AB] focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]/30"
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3 text-sm text-[#B8C0D4]">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 rounded border-[#F8FAFC]/30 bg-[#05050C] accent-[#8B5CF6]"
            />
            <span>{dict.contactPage.consentLabel}</span>
          </label>

          <button
            type="submit"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#7C3AED] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(124,58,237,0.65)] hover:bg-[#8B5CF6] transition-colors duration-150"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{dict.contactPage.submitButton}</span>
          </button>

          {openedUrl && (
            <div
              role="status"
              className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-100 space-y-2"
            >
              <p>{dict.contactPage.openedNotice}</p>
              <a
                href={openedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white underline"
              >
                <span>{dict.orderForm.step4.openAgainButton}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
