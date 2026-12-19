"use client";

import { COMPANY } from "@/data/company";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function StatisticsBand() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-gradient-to-r from-[#d4a253] via-[#dfac5c] to-[#e27d2d] text-[#070709] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPANY.stats.map((stat, idx) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-[#070709]/80 font-semibold">
                {t.stats[idx] ?? stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
