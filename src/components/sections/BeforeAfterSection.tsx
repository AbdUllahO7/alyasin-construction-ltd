"use client";

import { useState } from "react";
import { BEFORE_AFTER_PAIRS } from "@/data/media";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { BEFORE_AFTER_I18N } from "@/i18n/showcase-translations";

export function BeforeAfterSection() {
  const { t, locale } = useLanguage();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = BEFORE_AFTER_PAIRS[activeIdx];
  const currentTr = locale !== "en" ? BEFORE_AFTER_I18N[locale]?.[current.id] : undefined;

  return (
    <section className="relative bg-white text-[#0a192f] py-24 sm:py-32 overflow-hidden border-y border-[#0a192f]/10">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid-light opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#b8822e]">
              {t.beforeAfter.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight">
              {t.beforeAfter.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#070709]/65">
            {t.beforeAfter.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Selector Tabs */}
          <div className="lg:col-span-4 space-y-3">
            {BEFORE_AFTER_PAIRS.map((pair, idx) => {
              const pairTr = locale !== "en" ? BEFORE_AFTER_I18N[locale]?.[pair.id] : undefined;
              return (
              <button
                key={pair.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={cn(
                  "w-full text-left rounded-2xl p-5 border transition-all cursor-pointer",
                  activeIdx === idx
                    ? "bg-[#0a192f] text-white border-[#0a192f] shadow-xl"
                    : "bg-[#f7f5f0] text-[#0a192f] border-[#0a192f]/10 hover:border-[#e5a93c]"
                )}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4a253]">
                  {pairTr?.category ?? pair.category} • {pair.location}
                </p>
                <p className="mt-1 font-display text-lg font-bold">{pairTr?.title ?? pair.title}</p>
                <p
                  className={cn(
                    "mt-2 text-xs leading-relaxed",
                    activeIdx === idx ? "text-white/70" : "text-[#070709]/60"
                  )}
                >
                  {pairTr?.summary ?? pair.summary}
                </p>
              </button>
              );
            })}
          </div>

          {/* Interactive Slider */}
          <div className="lg:col-span-8">
            <BeforeAfterSlider
              beforeSrc={current.beforeSrc}
              afterSrc={current.afterSrc}
              beforeLabel={currentTr?.beforeLabel ?? current.beforeLabel}
              afterLabel={currentTr?.afterLabel ?? current.afterLabel}
              title={currentTr?.title ?? current.title}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
