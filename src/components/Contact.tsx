import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS, type ServiceKey } from '../data/business';
import {
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
  buildInquiryWhatsAppMessage,
  buildTelUrl,
  buildWhatsAppUrl,
  SERVICE_OPTIONS,
  validateInquiry,
  type InquiryFormData,
  type InquiryValidationErrors,
} from '../utils/inquiry';

interface ContactProps {
  preferredService: ServiceKey;
  prefillDetails?: { text: string; key: number } | null;
}

export function Contact({ preferredService, prefillDetails }: ContactProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    service: preferredService,
    details: '',
  });
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submitted, setSubmitted] = useState<InquiryFormData | null>(null);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, service: preferredService }));
  }, [preferredService]);

  useEffect(() => {
    if (!prefillDetails) return;
    setSubmitted(null);
    setFormData((prev) => ({ ...prev, details: prefillDetails.text }));
    setErrors((prev) => ({ ...prev, details: undefined }));
  }, [prefillDetails]);

  const telUrl = buildTelUrl();
  const whatsappUrl = buildWhatsAppUrl();
  const directionsUrl = buildGoogleMapsDirectionsUrl();
  const embedUrl = buildGoogleMapsEmbedUrl();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateInquiry(formData);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    setSubmitted({ ...formData });
  };

  const handleReset = () => {
    setSubmitted(null);
    setFormData({
      name: '',
      phone: '',
      service: preferredService,
      details: '',
    });
    setErrors({});
  };

  return (
    <section id="contact" className="bg-[#0B0F19] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
            Contact &amp; Location
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9CA3AF]">
            Visit our office in Laheriasarai, call us directly, or send your project details for a free estimate.
          </p>
        </div>

        {/* 2-Column Split: Details & Map */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch">
          {/* Left Column: Business Details & Quick Actions */}
          <div className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#111827] p-6 sm:p-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#2563EB]/12 text-[#3B82F6]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F9FAFB]">Office Address</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-[#D1D5DB]">
                    {BUSINESS.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-white/10 pt-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#2563EB]/12 text-[#3B82F6]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F9FAFB]">Working Hours</h3>
                  <p className="mt-1 text-[15px] text-[#D1D5DB] tabular-nums">
                    {BUSINESS.hoursShort}
                  </p>
                  <p className="mt-0.5 text-xs text-[#9CA3AF]">{BUSINESS.hoursFull}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 border-t border-white/10 pt-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#2563EB]/12 text-[#3B82F6]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F9FAFB]">Phone</h3>
                  <a
                    href={telUrl}
                    className="mt-1 inline-block text-lg font-semibold text-[#F9FAFB] hover:text-[#3B82F6] transition-colors tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            {/* Large Tappable Quick Action Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <a
                href={telUrl}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-3 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6] active:bg-[#1D4ED8] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                Call Now
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#16A34A] px-3 py-3 text-sm font-semibold text-white hover:bg-[#22C55E] active:bg-[#15803D] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                WhatsApp
              </a>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/20 bg-[#0B0F19] px-3 py-3 text-sm font-semibold text-[#F9FAFB] hover:border-[#3B82F6] hover:bg-[#161F31] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                <Navigation className="h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                Get Directions
              </a>
            </div>
          </div>

          {/* Right Column: Embedded Map Card */}
          <div className="flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#111827]">
            <div className="relative min-h-[320px] flex-1 overflow-hidden bg-[#131B2B]">
              {/* Crisp Fallback Map Visual (visible until/unless Google Maps iframe renders tiles) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 z-0 flex flex-col items-center justify-center"
              >
                <svg
                  className="h-full w-full opacity-45"
                  viewBox="0 0 600 360"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <rect width="600" height="360" fill="#131B2B" />
                  <path d="M0 90 H600 M0 180 H600 M0 270 H600" stroke="#24324A" strokeWidth="1.5" />
                  <path d="M120 0 V360 M240 0 V360 M360 0 V360 M480 0 V360" stroke="#24324A" strokeWidth="1.5" />
                  <path d="M-20 225 L620 135" stroke="#2E4161" strokeWidth="10" />
                  <path d="M270 -10 L325 370" stroke="#2E4161" strokeWidth="8" />
                  <path d="M60 360 L220 0" stroke="#1E2B40" strokeWidth="5" />
                  <circle cx="300" cy="180" r="34" fill="#2563EB" fillOpacity="0.16" />
                  <circle cx="300" cy="180" r="10" fill="#2563EB" stroke="#F9FAFB" strokeWidth="2.5" />
                </svg>
                <div className="pointer-events-none absolute inset-x-0 bottom-5 flex flex-col items-center px-4 text-center">
                  <div className="rounded-md border border-white/10 bg-[#0B0F19]/90 px-4 py-2 backdrop-blur-sm">
                    <p className="text-xs font-semibold text-[#F9FAFB]">
                      Hajma Chowk · Opp. Mithila Complex
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#9CA3AF]">
                      Mogalpura, Laheriasarai, Darbhanga 846001
                    </p>
                  </div>
                </div>
              </div>

              <iframe
                title="SD Construction & Infra Developers location at Hajma Chowk, Laheriasarai, Darbhanga"
                src={embedUrl}
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-10 h-full min-h-[320px] w-full border-0"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#111827] px-5 py-3.5">
              <span className="text-xs text-[#D1D5DB]">{BUSINESS.shortAddress}</span>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B82F6] hover:text-[#60A5FA] transition-colors whitespace-nowrap"
              >
                Open in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Quick Inquiry / Quote Form */}
        <div
          id="quote-form"
          className="mt-8 rounded-lg border border-white/10 bg-[#111827] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-[#F9FAFB]">
                Request a Free Quote
              </h3>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                Tell us what you are planning and we will get back to you with a clear estimate.
              </p>
            </div>
            <span className="text-xs text-[#9CA3AF]">Response during working hours (till 8:00 PM)</span>
          </div>

          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-6 rounded-lg border border-[#2563EB]/40 bg-[#0B0F19] p-6"
            >
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#3B82F6] mt-0.5" aria-hidden="true" />
                <div className="min-w-0 flex-1">
                  <h4 className="text-lg font-semibold text-[#F9FAFB]">
                    Inquiry received — thank you, {submitted.name}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#D1D5DB]">
                    We have recorded your request for{' '}
                    <span className="font-semibold text-white">{submitted.service}</span> and will reach out to{' '}
                    <span className="font-semibold text-white tabular-nums">{submitted.phone}</span> shortly.
                  </p>
                  {submitted.details.trim() && (
                    <p className="mt-2 text-xs text-[#9CA3AF]">
                      Project notes: {submitted.details.trim()}
                    </p>
                  )}

                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppUrl(buildInquiryWhatsAppMessage(submitted))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#22C55E] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send on WhatsApp too
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/15 px-5 py-2.5 text-sm font-semibold text-[#E5E7EB] hover:bg-white/5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Send another inquiry
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="inquiry-name" className="block text-sm font-medium text-[#E5E7EB]">
                  Full Name
                </label>
                <input
                  id="inquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, name: e.target.value }));
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Enter your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                  className={`mt-2 block min-h-[46px] w-full rounded-md border bg-[#0B0F19] px-4 py-2.5 text-sm text-[#F9FAFB] placeholder-[#6B7280] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 ${
                    errors.name ? 'border-red-500' : 'border-white/15'
                  }`}
                />
                {errors.name && (
                  <p id="inquiry-name-error" className="mt-1.5 text-xs text-red-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="inquiry-phone" className="block text-sm font-medium text-[#E5E7EB]">
                  Phone Number
                </label>
                <input
                  id="inquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, phone: e.target.value }));
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="e.g. +91 98765 43210"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'inquiry-phone-error' : undefined}
                  className={`mt-2 block min-h-[46px] w-full rounded-md border bg-[#0B0F19] px-4 py-2.5 text-sm text-[#F9FAFB] placeholder-[#6B7280] tabular-nums focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 ${
                    errors.phone ? 'border-red-500' : 'border-white/15'
                  }`}
                />
                {errors.phone && (
                  <p id="inquiry-phone-error" className="mt-1.5 text-xs text-red-400">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label htmlFor="inquiry-service" className="block text-sm font-medium text-[#E5E7EB]">
                  Service Needed
                </label>
                <select
                  id="inquiry-service"
                  name="service"
                  value={formData.service}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, service: e.target.value as ServiceKey }))
                  }
                  className="mt-2 block min-h-[46px] w-full rounded-md border border-white/15 bg-[#0B0F19] px-4 py-2.5 text-sm text-[#F9FAFB] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#0B0F19] text-[#F9FAFB]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label htmlFor="inquiry-details" className="block text-sm font-medium text-[#E5E7EB]">
                  Project Details
                </label>
                <textarea
                  id="inquiry-details"
                  name="details"
                  rows={4}
                  value={formData.details}
                  onChange={(e) => {
                    setFormData((prev) => ({ ...prev, details: e.target.value }));
                    if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                  }}
                  placeholder="Share plot size, location in Darbhanga, seepage area, or renovation requirements..."
                  aria-invalid={Boolean(errors.details)}
                  aria-describedby={errors.details ? 'inquiry-details-error' : undefined}
                  className={`mt-2 block w-full rounded-md border bg-[#0B0F19] px-4 py-3 text-sm text-[#F9FAFB] placeholder-[#6B7280] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30 ${
                    errors.details ? 'border-red-500' : 'border-white/15'
                  }`}
                />
                {errors.details && (
                  <p id="inquiry-details-error" className="mt-1.5 text-xs text-red-400">
                    {errors.details}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between md:col-span-2">
                <p className="text-xs text-[#9CA3AF]">
                  Or call us directly at{' '}
                  <a href={telUrl} className="text-[#D1D5DB] hover:text-[#3B82F6] tabular-nums underline underline-offset-2">
                    {BUSINESS.phoneDisplay}
                  </a>
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6] active:bg-[#1D4ED8] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111827]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send Inquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
