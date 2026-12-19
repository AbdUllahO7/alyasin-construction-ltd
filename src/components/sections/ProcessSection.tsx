"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function ProcessSection() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-[#0c0d11] py-24 sm:py-32 border-y border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#d4a253]">
            {t.process.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            {t.process.heading}
          </h2>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-6">
          {t.process.items.map((step, idx) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative rounded-3xl border border-white/10 bg-[#121318] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4a253]/15 font-mono text-xs font-bold text-[#d4a253] border border-[#d4a253]/30">
                    0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                    {step.duration}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-white/65">
                  {step.description}
                </p>
              </div>
              <div className="mt-6 h-[2px] w-full bg-gradient-to-r from-[#d4a253]/60 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
