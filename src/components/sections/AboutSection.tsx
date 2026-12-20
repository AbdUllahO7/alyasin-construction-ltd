"use client";

import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Building, FileDown } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/components/providers/LanguageProvider";

const BlueprintStructureScene = dynamic(
  () =>
    import("@/components/three/BlueprintStructureScene").then(
      (mod) => mod.BlueprintStructureScene
    ),
  { ssr: false }
);

export function AboutSection() {
  const { t, locale } = useLanguage();
  return (
    <section
      id="about"
      className="relative bg-white text-[#0a192f] py-24 sm:py-32 overflow-hidden border-t border-[#0a192f]/10"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid-light opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Visual Composition */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_30px_80px_rgba(7,7,9,0.16)]">
              <Image
                src="/media/images/extension-finished-luxury-exterior-45.jpeg"
                alt="Completed contemporary house extension by ALYASIN CONSTRUCTION LTD"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-white">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#d4a253]">
                    {t.about.cardEyebrow}
                  </p>
                  <p className="font-display text-lg font-semibold">
                    {t.about.cardTitle}
                  </p>
                </div>
                <span className="rounded-full bg-white/15 backdrop-blur-md px-3 py-1 font-mono text-xs">
                  M22 • North West
                </span>
              </div>
            </div>

            {/* Floating 3D + Certificate Card */}
            <div className="mt-6 sm:mt-0 sm:absolute sm:-bottom-10 sm:-right-6 w-full sm:w-72 rounded-2xl bg-[#0a192f] text-white p-5 shadow-2xl border border-[#e5a93c]/30">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 rounded-xl bg-[#121318] overflow-hidden">
                  <BlueprintStructureScene />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#d4a253]">
                    {t.about.regLabel}
                  </p>
                  <p className="font-display text-sm font-bold">
                    No. {COMPANY.companyNumber}
                  </p>
                  <p className="text-[11px] text-white/60 mt-0.5">
                    {t.about.regSub}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#070709]/15 bg-white px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] text-[#070709]">
              <Building className="h-3.5 w-3.5 text-[#d4a253]" />
              {t.about.eyebrow}
            </div>

            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08]">
              {t.about.headline}
            </h2>

            <p className="text-base leading-relaxed text-[#070709]/75">
              {t.about.lead}
            </p>
            <p className="text-sm leading-relaxed text-[#070709]/65">
              {t.about.body}
            </p>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-2xl bg-white p-5 border border-[#070709]/10 shadow-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#d4a253] font-semibold">
                  {t.about.missionLabel}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#070709]/75">
                  {t.about.mission}
                </p>
              </div>
              <div className="rounded-2xl bg-white p-5 border border-[#070709]/10 shadow-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#d4a253] font-semibold">
                  {t.about.visionLabel}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#070709]/75">
                  {t.about.vision}
                </p>
              </div>
            </div>

            {/* Key Credentials */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-[#070709]/80">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#d4a253]" />
                {t.about.warrantyBadge}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#d4a253]" />
                {t.about.complianceBadge}
              </span>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#070709] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#d4a253] hover:text-[#070709] transition-colors"
              >
                {t.about.cta}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="/docs/ALYACIN.pdf"
                download="ALYASIN-CONSTRUCTION-LTD-Certificate.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#070709]/20 bg-white px-6 py-3.5 text-sm font-semibold text-[#070709] hover:border-[#d4a253] hover:text-[#b8822e] transition-colors"
              >
                <FileDown className="h-4 w-4 text-[#d4a253]" />
                {locale === "ar"
                  ? "ملف الشركة (PDF)"
                  : locale === "de"
                  ? "Firmenprofil (PDF)"
                  : locale === "fr"
                  ? "Profil Entreprise (PDF)"
                  : "Company Profile (PDF)"}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
