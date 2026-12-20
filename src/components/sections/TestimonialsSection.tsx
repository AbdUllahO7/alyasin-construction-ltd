"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import { Star, ChevronLeft, ChevronRight, Quote, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TESTIMONIALS_I18N } from "@/i18n/showcase-translations";

export function TestimonialsSection() {
  const { t, locale } = useLanguage();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="relative bg-[#f7f5f0] text-[#0a192f] py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c98a1e] font-semibold">
              {t.testimonials.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0a192f]">
              {t.testimonials.heading}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/testimonials#write-review"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0a192f] px-5 py-2.5 text-xs font-semibold text-[#e5a93c] hover:bg-[#13294b] transition-colors shadow-sm"
            >
              <span>
                {locale === "ar"
                  ? "أضف تقييمك وصورك"
                  : locale === "de"
                  ? "Bewertung abgeben"
                  : locale === "fr"
                  ? "Laisser un avis"
                  : "Leave a Review"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0a192f]/15 bg-white text-[#0a192f] hover:border-[#e5a93c] hover:text-[#c98a1e] transition-colors cursor-pointer shadow-sm"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0a192f]/15 bg-white text-[#0a192f] hover:border-[#e5a93c] hover:text-[#c98a1e] transition-colors cursor-pointer shadow-sm"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-6">
            {COMPANY.testimonials.map((item) => {
              const tr = locale !== "en" ? TESTIMONIALS_I18N[locale]?.[item.name] : undefined;
              return (
              <div
                key={item.name}
                className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-6"
              >
                <div className="h-full rounded-3xl bg-white border border-[#0a192f]/10 p-8 flex flex-col justify-between shadow-[0_12px_35px_rgba(10,25,47,0.06)]">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-1 text-[#e5a93c]">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-[#e5a93c]" />
                        ))}
                      </div>
                      <Quote className="h-6 w-6 text-[#0a192f]/15" />
                    </div>
                    <p className="text-sm leading-relaxed text-[#334155]">
                      &ldquo;{tr?.quote ?? item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#0a192f]/10">
                    <p className="font-display text-base font-bold text-[#0a192f]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#c98a1e] font-medium mt-0.5">{tr?.project ?? item.project}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748b] mt-1">
                      {item.location}
                    </p>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
