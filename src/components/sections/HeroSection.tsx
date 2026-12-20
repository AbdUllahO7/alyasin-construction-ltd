"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ShieldCheck } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "@/data/company";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { useLanguage } from "@/components/providers/LanguageProvider";

const ArchitecturalHeroScene = dynamic(
  () =>
    import("@/components/three/ArchitecturalHeroScene").then(
      (mod) => mod.ArchitecturalHeroScene
    ),
  { ssr: false }
);

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#f7f5f0] text-[#0a192f] pt-28 pb-14 flex flex-col justify-between">
      {/* Subtle Light Architectural Video Backdrop */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/posters/extension-groundworks-site-08.jpg"
          className="h-full w-full object-cover opacity-10 scale-105"
        >
          <source
            src="/media/videos/extension-groundworks-site-08.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#f7f5f0]/95 via-[#f7f5f0]/85 to-[#f7f5f0]" />
        <div className="absolute inset-0 bg-architectural-grid opacity-80" />
      </div>

      {/* Main 2-Column Grid (Automatically mirrors cleanly in LTR & RTL with zero overlap) */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 my-auto pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Text Column */}
          <div className="lg:col-span-7">
            {/* Registration Pill */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#e5a93c]/40 bg-[#0a192f] px-4 py-1.5 text-xs font-mono tracking-wider text-[#e5a93c] shadow-md"
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span>{t.hero.badge}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.06] text-[#0a192f]"
            >
              {t.hero.titleStart}
              <span className="text-gradient-gold">{t.hero.titleHighlight}</span>
              {t.hero.titleEnd}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22 }}
              className="mt-6 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-[#0a192f]/90"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton href="/contact" variant="primary">
                {t.hero.ctaPrimary}
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton href="/projects" variant="glass">
                {t.hero.ctaSecondary}
              </MagneticButton>

              <a
                href={COMPANY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#0a192f]/15 bg-white/90 px-5 py-3.5 text-sm font-medium text-[#0a192f] shadow-sm hover:border-[#25D366] hover:text-[#15803d] transition-colors"
              >
                <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
                <span>{t.nav.callPrefix === "اتصل" ? "تواصل عبر واتساب" : "WhatsApp"}</span>
              </a>
            </motion.div>
          </div>

          {/* Dedicated 3D Architectural Viewport (Transparent, floating cleanly with zero overlap) */}
          <div className="lg:col-span-5 relative h-[340px] sm:h-[420px] lg:h-[500px] w-full">
            <ArchitecturalHeroScene />
          </div>
        </div>
      </div>

      {/* Bottom Stats & Scroll Indicator */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-3xl bg-white/95 backdrop-blur-xl border border-[#0a192f]/10 p-6 sm:p-7 shadow-[0_20px_50px_rgba(10,25,47,0.08)]">
          {COMPANY.stats.map((stat, idx) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-[#0a192f]">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#475569]">
                {t.stats[idx] ?? stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-[#475569]">
          <span>{t.hero.disciplinesLine}</span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 hover:text-[#c98a1e] transition-colors"
          >
            {t.hero.scrollLabel}
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#c98a1e]" />
          </a>
        </div>
      </div>
    </section>
  );
}
