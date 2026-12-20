import { ArrowRight, MessageCircle, Star } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { buildWhatsAppUrl } from '../utils/inquiry';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onRequestQuote: () => void;
}

export function Hero({ onRequestQuote }: HeroProps) {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-64px)] max-h-[820px] flex-col justify-between overflow-hidden bg-[#0B0F19]"
    >
      {/* Background Architectural Photograph */}
      <SafeImage
        src={BUSINESS.heroImage}
        alt="Modern multi-story residential building completed by SD Construction & Infra Developers"
        loading="eager"
        fallbackTitle={BUSINESS.name}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />

      {/* Measured Scrim for Strong Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B0F19]/95 via-[#0B0F19]/82 to-[#0B0F19]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B0F19] via-transparent to-[#0B0F19]/50"
      />

      {/* Main Content */}
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          {/* Unboxed Trust Marker */}
          <div className="mb-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#E5E7EB]">
            <span className="inline-flex items-center gap-1.5 text-[#FBBF24] tabular-nums">
              <Star className="h-4 w-4 fill-current" aria-hidden="true" />
              <span className="font-semibold text-[#F9FAFB]">5.0 Rated</span>
            </span>
            <span aria-hidden="true" className="text-[#6B7280]">
              ·
            </span>
            <span className="tabular-nums text-[#D1D5DB]">
              {BUSINESS.reviewCount} Google Reviews
            </span>
          </div>

          <h1 className="text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#F9FAFB]">
            Quality Construction &amp; Reliable Building Solutions in Darbhanga
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#D1D5DB] sm:text-lg">
            Trusted real estate builders and contractors delivering strong homes, renovations, and waterproofing solutions.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onRequestQuote}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-[#2563EB] px-6 py-3 text-base font-semibold text-white hover:bg-[#3B82F6] active:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
            >
              Request Free Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md border border-white/25 bg-[#0B0F19]/60 px-6 py-3 text-base font-semibold text-[#F9FAFB] backdrop-blur-sm hover:border-[#3B82F6] hover:bg-[#111827] transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0F19]"
            >
              <MessageCircle className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Quiet Summary Bar */}
      <div className="border-t border-white/10 bg-[#0B0F19]/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4 text-sm text-[#D1D5DB] sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="whitespace-nowrap">Building Construction</span>
            <span aria-hidden="true" className="hidden text-[#4B5563] sm:inline">·</span>
            <span className="whitespace-nowrap">Basement Waterproofing</span>
            <span aria-hidden="true" className="hidden text-[#4B5563] sm:inline">·</span>
            <span className="whitespace-nowrap">Bathroom Remodelling</span>
          </div>
          <span className="text-[#9CA3AF] tabular-nums">{BUSINESS.hoursFull}</span>
        </div>
      </div>
    </section>
  );
}
