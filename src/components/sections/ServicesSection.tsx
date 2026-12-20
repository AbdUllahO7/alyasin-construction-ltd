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
    <section id="services" className="relative bg-[#f7f5f0] text-[#0a192f] py-24 sm:py-32 border-t border-[#0a192f]/10">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-70" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c98a1e] font-semibold">
              {t.services.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0a192f]">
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
                    ? "bg-[#0a192f] text-[#e5a93c] font-semibold shadow-sm"
                    : "border border-[#0a192f]/15 bg-white text-[#0a192f]/75 hover:border-[#e5a93c] hover:text-[#0a192f]"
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
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0a192f] px-8 py-4 text-sm font-semibold text-[#e5a93c] hover:bg-[#13294b] transition-all shadow-md"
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
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-[#0a192f]/10 bg-white shadow-[0_10px_35px_rgba(10,25,47,0.06)] transition-all hover:border-[#e5a93c] hover:shadow-[0_20px_50px_rgba(10,25,47,0.12)]"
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0a192f]/90 text-[#e5a93c] shadow-md">
          <Icon className="h-5 w-5" />
        </div>
        <span className="absolute top-4 right-4 rounded-full bg-white/90 backdrop-blur-md border border-[#0a192f]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#0a192f] font-semibold">
          {service.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-display text-xl font-bold text-[#0a192f] group-hover:text-[#c98a1e] transition-colors">
            {localized?.title ?? service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
            {localized?.shortDescription ?? service.shortDescription}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#0a192f]/10 flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#64748b]">
            {service.timeline}
          </span>
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#c98a1e] group-hover:gap-2.5 transition-all"
          >
            {t.services.explore}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
