import { Star } from 'lucide-react';
import { BUSINESS, REVIEWS } from '../data/business';

function StarRow({ count = 5, size = 'h-4 w-4' }: { count?: number; size?: string }) {
  return (
    <div className="inline-flex items-center gap-0.5 text-[#FBBF24]" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, idx) => (
        <Star key={idx} className={`${size} fill-current`} aria-hidden="true" />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section
      id="reviews"
      className="border-y border-white/10 bg-[#111827] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Prominent Horizontal Rating Summary Card */}
        <div className="flex flex-col gap-6 rounded-lg border border-white/10 bg-[#0B0F19] p-7 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="flex items-baseline gap-1.5 shrink-0">
              <span className="text-5xl font-bold tracking-tight text-[#F9FAFB] tabular-nums">
                5.0
              </span>
              <span className="text-lg font-medium text-[#9CA3AF]">/ 5</span>
            </div>
            <div className="sm:border-l sm:border-white/10 sm:pl-6">
              <StarRow count={5} size="h-5 w-5" />
              <h2 className="mt-2 text-xl font-bold tracking-tight text-[#F9FAFB] sm:text-2xl">
                5.0 out of 5 Stars ({BUSINESS.reviewCount} Google Reviews)
              </h2>
              <p className="mt-1 text-sm text-[#9CA3AF]">
                Trusted by homeowners and businesses in Laheriasarai and across Darbhanga.
              </p>
            </div>
          </div>

          <div className="text-sm text-[#D1D5DB] lg:text-right shrink-0">
            <div>Honest pricing</div>
            <div className="text-[#9CA3AF]">Strong build · Timely handover</div>
          </div>
        </div>

        {/* 3 Spacious Client Testimonials */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-lg border border-white/10 bg-[#0B0F19]/70 p-7"
            >
              <div>
                <StarRow count={review.rating} />
                <blockquote className="mt-4 text-[15px] leading-relaxed text-[#E5E7EB]">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-white/10 pt-4">
                <div className="text-sm font-semibold text-[#F9FAFB]">{review.author}</div>
                <div className="mt-0.5 text-xs text-[#9CA3AF]">
                  {review.projectType} · {review.area}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
