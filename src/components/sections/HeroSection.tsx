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
    <section className="relative min-h-screen w-full overflow-hidden bg-[#070709] pt-28 pb-16 flex flex-col justify-between">
      {/* Cinematic Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/media/posters/extension-groundworks-site-08.jpg"
          className="h-full w-full object-cover opacity-35 scale-105"
        >
          <source
            src="/media/videos/extension-groundworks-site-08.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#070709]/80 via-[#070709]/60 to-[#070709]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070709] via-[#070709]/70 to-transparent" />
        <div className="absolute inset-0 bg-architectural-grid opacity-50" />
      </div>

      {/* 3D Architectural Canvas (Right Side on Desktop) */}
      <div className="pointer-events-none lg:pointer-events-auto absolute right-0 top-16 bottom-16 w-full lg:w-[52%] z-10 opacity-75 lg:opacity-100">
        <ArchitecturalHeroScene />
      </div>

      {/* Foreground Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 my-auto pt-8">
        <div className="max-w-3xl">
          {/* Registration Pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#d4a253]/35 bg-[#121318]/80 backdrop-blur-md px-4 py-1.5 text-xs font-mono tracking-wider text-[#d4a253]"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>{t.hero.badge}</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="mt-6 font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.03] text-white"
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
            className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/75"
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
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 px-5 py-3.5 text-sm font-mono text-white/90 hover:border-[#25D366] hover:text-[#25D366] transition-colors"
            >
              <FaWhatsapp className="h-4 w-4 text-[#25D366]" />
              {COMPANY.phone}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom Stats & Scroll Indicator */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 mt-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 rounded-3xl glass-panel p-6 sm:p-7">
          {COMPANY.stats.map((stat, idx) => (
            <div key={stat.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold text-white">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/55">
                {t.stats[idx] ?? stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between text-xs font-mono uppercase tracking-[0.2em] text-white/45">
          <span>{t.hero.disciplinesLine}</span>
          <a
            href="#about"
            className="inline-flex items-center gap-2 hover:text-[#d4a253] transition-colors"
          >
            {t.hero.scrollLabel}
            <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#d4a253]" />
          </a>
        </div>
      </div>
    </section>
  );
}
