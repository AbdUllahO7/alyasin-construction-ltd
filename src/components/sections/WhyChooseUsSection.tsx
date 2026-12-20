"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function WhyChooseUsSection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-white text-[#0a192f] py-24 sm:py-32 border-y border-[#0a192f]/10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c98a1e] font-semibold">
            {t.why.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0a192f]">
            {t.why.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.why.items.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative rounded-3xl border border-[#0a192f]/10 bg-[#f7f5f0] p-8 hover:border-[#e5a93c] hover:bg-white hover:shadow-xl transition-all"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-xs tracking-[0.2em] text-[#c98a1e] font-semibold">
                  {t.why.pillarLabel} 0{idx + 1}
                </span>
                <ShieldCheck className="h-5 w-5 text-[#0a192f]/30 group-hover:text-[#e5a93c] transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0a192f]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
