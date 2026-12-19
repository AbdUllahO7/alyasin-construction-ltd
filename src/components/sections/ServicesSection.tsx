"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Home,
  Building2,
  UtensilsCrossed,
  Bath,
  ArrowUpRight,
  Maximize2,
  Sparkles,
  Layers,
  Paintbrush,
  Brush,
  Grid,
  Triangle,
  Trees,
  Store,
  Briefcase,
  Wrench,
  HardHat,
  type LucideIcon,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/services";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

const ICON_MAP: Record<string, LucideIcon> = {
  Home,
  Building2,
  UtensilsCrossed,
  Bath,
  ArrowUpRight,
  Maximize2,
  Sparkles,
  Layers,
  Paintbrush,
  Brush,
  Grid,
  Triangle,
  Trees,
  Store,
  Briefcase,
  Wrench,
  HardHat,
};

const CATEGORIES = ["All", "Residential", "Structural", "Interior", "Exterior", "Commercial"] as const;

export function ServicesSection({ limit }: { limit?: number }) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCategory === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const displayed = limit && activeCategory === "All" ? filtered.slice(0, limit) : filtered;

  return (
    <section id="services" className="relative bg-[#070709] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#d4a253]">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              {t.services.heading}
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-medium tracking-wider uppercase transition-all cursor-pointer",
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[#d4a253] to-[#e27d2d] text-[#070709] font-semibold"
                    : "border border-white/15 bg-white/[0.03] text-white/70 hover:border-white/35 hover:text-white"
                )}
              >
                {t.services.categories[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((service, idx) => (
            <ServiceCard key={service.slug} service={service} index={idx} />
          ))}
        </div>

        {limit && activeCategory === "All" && (
          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#d4a253]/50 bg-[#d4a253]/10 px-8 py-4 text-sm font-semibold text-[#d4a253] hover:bg-[#d4a253] hover:text-[#070709] transition-all"
            >
              {t.services.viewAll}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  const { t } = useLanguage();
  const Icon = ICON_MAP[service.iconName] ?? Building2;
  const localized = t.services.items[service.slug];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ y: -6 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111216] shadow-xl transition-colors hover:border-[#d4a253]/50"
    >
      {/* Image Header */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={service.heroImage}
          alt={service.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111216] via-[#111216]/30 to-transparent" />
        <div className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-2xl glass-panel text-[#d4a253]">
          <Icon className="h-5 w-5" />
        </div>
        <span className="absolute top-4 right-4 rounded-full bg-black/60 backdrop-blur-md border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/80">
          {service.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-xl font-bold text-white group-hover:text-[#d4a253] transition-colors">
            {localized?.title ?? service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-white/65">
            {localized?.shortDescription ?? service.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <span className="font-mono text-[11px] text-white/45">
            {service.timeline}
          </span>
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#d4a253] group-hover:gap-2.5 transition-all"
          >
            {t.services.explore}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
