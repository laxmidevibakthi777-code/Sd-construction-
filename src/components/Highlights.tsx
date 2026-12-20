import { HIGHLIGHTS } from '../data/business';

export function Highlights() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="border-y border-white/10 bg-[#111827] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <h2
            id="why-choose-us-heading"
            className="text-2xl font-bold tracking-tight text-[#F9FAFB] sm:text-3xl"
          >
            Why Choose SD Construction
          </h2>
          <p className="text-sm text-[#9CA3AF]">
            Built on honest pricing, durable engineering, and local accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map((item) => (
            <div key={item.id} className="border-t border-white/15 pt-5">
              {item.metric && (
                <div className="text-2xl font-bold tracking-tight text-[#3B82F6] tabular-nums">
                  {item.metric}
                </div>
              )}
              <h3 className="mt-2 text-base font-semibold text-[#F9FAFB] leading-snug">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9CA3AF]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
