import { useState } from 'react';
import { ArrowRight, Calculator, MessageCircle } from 'lucide-react';
import {
  buildEstimateInquiryText,
  buildEstimateWhatsAppMessage,
  calculateEstimate,
  ESTIMATOR_SERVICES,
  formatINR,
  formatINRCompact,
  getEstimatorService,
  type CostEstimateResult,
  type EstimatorServiceId,
  type FinishTier,
} from '../utils/estimator';
import { buildWhatsAppUrl } from '../utils/inquiry';
import type { ServiceKey } from '../data/business';

interface CostEstimatorProps {
  onRequestFormalQuote: (service: ServiceKey, prefillText: string) => void;
  onEstimateChange?: (result: CostEstimateResult) => void;
}

export function CostEstimator({ onRequestFormalQuote, onEstimateChange }: CostEstimatorProps) {
  const [serviceId, setServiceId] = useState<EstimatorServiceId>('building-construction');
  const [sqFtInput, setSqFtInput] = useState<string>('1200');
  const [tier, setTier] = useState<FinishTier>('standard');

  const activeService = getEstimatorService(serviceId);
  const numericSqFt = Number(sqFtInput.replace(/[^0-9]/g, '')) || 0;
  const result = calculateEstimate(serviceId, numericSqFt, tier);

  const notifyChange = (nextId: EstimatorServiceId, nextSqFt: number, nextTier: FinishTier) => {
    if (onEstimateChange) {
      onEstimateChange(calculateEstimate(nextId, nextSqFt, nextTier));
    }
  };

  const handleSelectService = (nextId: EstimatorServiceId) => {
    const nextConfig = getEstimatorService(nextId);
    setServiceId(nextId);
    setSqFtInput(String(nextConfig.defaultSqFt));
    notifyChange(nextId, nextConfig.defaultSqFt, tier);
  };

  const handleSqFtChange = (raw: string) => {
    const cleaned = raw.replace(/[^0-9]/g, '').slice(0, 5);
    setSqFtInput(cleaned);
    notifyChange(serviceId, Number(cleaned) || 0, tier);
  };

  const handleSliderChange = (val: number) => {
    setSqFtInput(String(val));
    notifyChange(serviceId, val, tier);
  };

  const handleTierChange = (nextTier: FinishTier) => {
    setTier(nextTier);
    notifyChange(serviceId, numericSqFt, nextTier);
  };

  const sliderValue = Math.min(
    Math.max(numericSqFt || activeService.minSqFt, activeService.minSqFt),
    activeService.maxSqFt
  );

  const whatsappEstimateUrl = buildWhatsAppUrl(buildEstimateWhatsAppMessage(result));

  return (
    <section
      id="estimator"
      aria-labelledby="cost-estimator-heading"
      className="border-t border-white/10 bg-[#0B0F19] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2
              id="cost-estimator-heading"
              className="text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl"
            >
              Project Cost Estimator
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9CA3AF]">
              Select a service and enter your approximate area to get an instant ballpark budget range in Darbhanga.
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm text-[#9CA3AF] shrink-0">
            <Calculator className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
            Instant INR estimate
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Controls Column */}
          <div className="flex flex-col justify-between gap-7 rounded-lg border border-white/10 bg-[#111827] p-6 sm:p-8 lg:col-span-7">
            {/* Step 1: Service Type */}
            <div>
              <label className="block text-sm font-semibold text-[#F9FAFB]">
                1. Service Type
              </label>
              <div
                role="radiogroup"
                aria-label="Select service type for cost estimate"
                className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
              >
                {ESTIMATOR_SERVICES.map((item) => {
                  const selected = item.id === serviceId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => handleSelectService(item.id)}
                      className={`flex min-h-[46px] items-center justify-between rounded-md border px-4 py-2.5 text-left text-sm font-medium transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                        selected
                          ? 'border-[#3B82F6] bg-[#2563EB] text-white'
                          : 'border-white/15 bg-[#0B0F19] text-[#D1D5DB] hover:border-[#3B82F6]/60 hover:text-white'
                      }`}
                    >
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Approximate Square Footage */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="estimator-sqft" className="text-sm font-semibold text-[#F9FAFB]">
                  2. Approximate {activeService.unitLabel}
                </label>
                <span className="text-xs text-[#9CA3AF] tabular-nums">
                  {activeService.minSqFt.toLocaleString('en-IN')} – {activeService.maxSqFt.toLocaleString('en-IN')} sq ft typical
                </span>
              </div>

              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative sm:w-44 shrink-0">
                  <input
                    id="estimator-sqft"
                    name="sqft"
                    type="text"
                    inputMode="numeric"
                    value={sqFtInput}
                    onChange={(e) => handleSqFtChange(e.target.value)}
                    placeholder={String(activeService.defaultSqFt)}
                    className="block min-h-[46px] w-full rounded-md border border-white/15 bg-[#0B0F19] px-4 pr-14 py-2.5 text-base font-semibold text-[#F9FAFB] tabular-nums placeholder-[#6B7280] focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
                  />
                  <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#9CA3AF]">
                    sq ft
                  </span>
                </div>

                <div className="flex-1">
                  <input
                    type="range"
                    aria-label="Adjust approximate square footage"
                    min={activeService.minSqFt}
                    max={activeService.maxSqFt}
                    step={activeService.stepSqFt}
                    value={sliderValue}
                    onChange={(e) => handleSliderChange(Number(e.target.value))}
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-[#1F2937] accent-[#2563EB]"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-[#9CA3AF] tabular-nums">
                    <span>{activeService.minSqFt.toLocaleString('en-IN')} sq ft</span>
                    <span>{activeService.maxSqFt.toLocaleString('en-IN')} sq ft</span>
                  </div>
                </div>
              </div>
              {!result.isValid && (
                <p className="mt-2 text-xs text-amber-400">
                  Enter an area between 10 and 50,000 sq ft to view an estimate.
                </p>
              )}
            </div>

            {/* Step 3: Material & Finish Specification */}
            <div>
              <span className="block text-sm font-semibold text-[#F9FAFB]">
                3. Specification Grade
              </span>
              <div
                role="radiogroup"
                aria-label="Select finish grade"
                className="mt-3 inline-flex w-full rounded-md border border-white/10 bg-[#0B0F19] p-1 sm:w-auto"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={tier === 'standard'}
                  onClick={() => handleTierChange('standard')}
                  className={`flex-1 min-h-[40px] rounded px-5 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] sm:flex-none ${
                    tier === 'standard'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#D1D5DB] hover:text-white'
                  }`}
                >
                  Standard
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={tier === 'premium'}
                  onClick={() => handleTierChange('premium')}
                  className={`flex-1 min-h-[40px] rounded px-5 py-2 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] sm:flex-none ${
                    tier === 'premium'
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#D1D5DB] hover:text-white'
                  }`}
                >
                  Premium
                </button>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#9CA3AF]">
                {activeService.rates[tier].note}
              </p>
            </div>
          </div>

          {/* Live Output Column */}
          <div className="flex flex-col justify-between rounded-lg border border-[#2563EB]/40 bg-[#111827] p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-[#93C5FD]">Estimated Budget Range</p>

              <div className="mt-3" aria-live="polite">
                {result.isValid ? (
                  <>
                    <div
                      data-testid="estimate-range-output"
                      className="text-3xl font-bold tracking-tight text-[#F9FAFB] tabular-nums sm:text-[2rem] leading-tight"
                    >
                      {formatINR(result.totalMin)} – {formatINR(result.totalMax)}
                    </div>
                    <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm font-medium text-[#D1D5DB] tabular-nums">
                      <span className="whitespace-nowrap">
                        Approx. {formatINRCompact(result.totalMin)} – {formatINRCompact(result.totalMax)}
                      </span>
                      <span aria-hidden="true" className="hidden text-[#4B5563] sm:inline">·</span>
                      <span className="whitespace-nowrap text-[#9CA3AF]">
                        ₹{result.rateMin.toLocaleString('en-IN')}–₹{result.rateMax.toLocaleString('en-IN')} / sq ft
                      </span>
                    </p>
                  </>
                ) : (
                  <div
                    data-testid="estimate-range-output"
                    className="text-2xl font-bold text-[#9CA3AF]"
                  >
                    Enter valid area
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#9CA3AF]">Service</span>
                  <span className="font-medium text-[#F9FAFB] text-right">{activeService.label}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#9CA3AF]">Area</span>
                  <span className="font-medium text-[#F9FAFB] tabular-nums">
                    {result.isValid ? `${result.sqFt.toLocaleString('en-IN')} sq ft` : '—'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#9CA3AF]">Specification</span>
                  <span className="font-medium text-[#F9FAFB] capitalize">{tier}</span>
                </div>
                <p className="pt-2 text-xs leading-relaxed text-[#9CA3AF]">
                  Includes: {activeService.includes}. Actual project cost is finalized after site inspection and material selection.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={() =>
                  onRequestFormalQuote(
                    activeService.inquiryService,
                    buildEstimateInquiryText(result)
                  )
                }
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white hover:bg-[#3B82F6] active:bg-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
              >
                Submit Details for Formal Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappEstimateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md border border-white/20 bg-[#0B0F19] px-5 py-2.5 text-sm font-semibold text-[#F9FAFB] hover:border-[#22C55E] hover:bg-[#161F31] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
              >
                <MessageCircle className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                Send Estimate on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
