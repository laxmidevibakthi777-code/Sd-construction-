import { ArrowUpRight, Bath, Building2, Droplets, Wrench } from 'lucide-react';
import { SERVICES, type ServiceItem, type ServiceKey } from '../data/business';

interface ServicesProps {
  onSelectService: (service: ServiceKey) => void;
}

function ServiceIcon({ name }: { name: ServiceItem['icon'] }) {
  switch (name) {
    case 'building':
      return <Building2 className="h-6 w-6 text-[#3B82F6]" aria-hidden="true" />;
    case 'droplets':
      return <Droplets className="h-6 w-6 text-[#3B82F6]" aria-hidden="true" />;
    case 'bath':
      return <Bath className="h-6 w-6 text-[#3B82F6]" aria-hidden="true" />;
    case 'wrench':
      return <Wrench className="h-6 w-6 text-[#3B82F6]" aria-hidden="true" />;
  }
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section id="services" className="bg-[#0B0F19] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
              Our Construction Services
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#9CA3AF]">
              Dependable workmanship from foundation waterproofing to full residential and commercial construction in Darbhanga.
            </p>
          </div>
          <p className="text-sm text-[#9CA3AF] shrink-0">
            Residential &amp; Commercial · Laheriasarai
          </p>
        </div>

        {/* Clean 2x2 Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-lg border border-white/10 bg-[#111827] p-7 transition-colors duration-200 hover:border-[#3B82F6]/50 hover:bg-[#141D2E]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#2563EB]/12">
                    <ServiceIcon name={service.icon} />
                  </div>
                  <span className="text-sm font-medium text-[#9CA3AF] tabular-nums">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-[#F9FAFB]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#D1D5DB]">
                  {service.description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <span className="text-xs text-[#9CA3AF]">{service.scope}</span>
                <button
                  type="button"
                  onClick={() => onSelectService(service.inquiryValue)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
                >
                  Get estimate
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Custom Estimate Note */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#D1D5DB]">
            Need a specific service? Contact us for a custom estimate.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="#estimator"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E5E7EB] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
            >
              Try Cost Estimator
              <ArrowUpRight className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onSelectService('Other')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#60A5FA] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] rounded-sm"
            >
              Request custom estimate
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
