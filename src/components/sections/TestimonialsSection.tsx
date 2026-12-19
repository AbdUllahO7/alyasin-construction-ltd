"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TESTIMONIALS_I18N } from "@/i18n/showcase-translations";

export function TestimonialsSection() {
  const { t, locale } = useLanguage();
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="relative bg-[#070709] py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#d4a253]">
              {t.testimonials.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {t.testimonials.heading}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={scrollPrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white hover:border-[#d4a253] hover:text-[#d4a253] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white hover:border-[#d4a253] hover:text-[#d4a253] transition-colors cursor-pointer"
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
                <div className="h-full rounded-3xl glass-panel p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-1 text-[#d4a253]">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-[#d4a253]" />
                        ))}
                      </div>
                      <Quote className="h-6 w-6 text-white/15" />
                    </div>
                    <p className="text-sm leading-relaxed text-white/80">
                      &ldquo;{tr?.quote ?? item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10">
                    <p className="font-display text-base font-bold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#d4a253] mt-0.5">{tr?.project ?? item.project}</p>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/45 mt-1">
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
