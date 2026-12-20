"use client";

import { COMPANY } from "@/data/company";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function StatisticsBand() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#0a192f] text-white py-16 border-y border-[#e5a93c]/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPANY.stats.map((stat, idx) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#e5a93c]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-white/75 font-semibold">
                {t.stats[idx] ?? stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
