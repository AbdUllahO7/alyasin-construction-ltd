"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, Expand } from "lucide-react";
import { FEATURED_PROJECTS, type MediaCategory } from "@/data/media";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { PROJECTS_I18N } from "@/i18n/showcase-translations";

const PROJECT_FILTERS: MediaCategory[] = [
  "All",
  "Extensions",
  "Plastering & Interiors",
  "Roofing",
  "Bathrooms & Tiling",
  "Commercial",
];

export function FeaturedProjectsSection() {
  const { t, p, locale } = useLanguage();
  const [filter, setFilter] = useState<MediaCategory>("All");
  const [lightboxImg, setLightboxImg] = useState<{ src: string; title: string } | null>(null);

  const items =
    filter === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="relative bg-[#f7f5f0] text-[#0a192f] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c98a1e] font-semibold">
              {t.projects.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0a192f]">
              {t.projects.heading}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROJECT_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all cursor-pointer",
                  filter === cat
                    ? "bg-[#0a192f] text-[#e5a93c] font-semibold"
                    : "border border-[#0a192f]/15 bg-white text-[#0a192f]/75 hover:border-[#e5a93c] hover:text-[#0a192f]"
                )}
              >
                {p.mediaCategories[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((project, idx) => {
            const projTr = locale !== "en" ? PROJECTS_I18N[locale]?.[project.id] : undefined;
            const projTitle = projTr?.title ?? project.title;
            return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className={cn(
                "group relative overflow-hidden rounded-3xl border border-[#0a192f]/10 bg-white shadow-[0_12px_35px_rgba(10,25,47,0.06)] hover:border-[#e5a93c] transition-all",
                idx === 0 && "md:col-span-2 lg:col-span-2"
              )}
            >
              <div className={cn("relative w-full overflow-hidden", idx === 0 ? "aspect-[16/9]" : "aspect-[4/3]")}>
                <Image
                  src={project.coverImage}
                  alt={projTitle}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={() => setLightboxImg({ src: project.coverImage, title: projTitle })}
                  aria-label={`View ${projTitle} fullscreen`}
                  className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#0a192f]/85 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Expand className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#c98a1e] font-semibold">
                  <span>{p.mediaCategories[project.category]}</span>
                  <span className="inline-flex items-center gap-1 text-[#475569]">
                    <MapPin className="h-3.5 w-3.5 text-[#c98a1e]" />
                    {project.location}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#0a192f]">
                  <Link
                    href={`/projects/${project.id}`}
                    className="hover:text-[#c98a1e] transition-colors"
                  >
                    {projTitle}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {projTr?.description ?? project.description}
                </p>
                <div className="mt-4 pt-4 border-t border-[#0a192f]/10 flex items-center justify-between gap-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#64748b]">
                    {projTr?.scope ?? project.scope}
                  </p>
                  <Link
                    href={`/projects/${project.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#c98a1e] shrink-0 hover:gap-2 transition-all"
                  >
                    {t.services.explore}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-[#0a192f] px-7 py-4 text-sm font-semibold text-[#e5a93c] hover:bg-[#13294b] transition-all shadow-md"
          >
            {t.projects.openGallery}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Quick Fullscreen Viewer */}
      {lightboxImg && (
        <div
          onClick={() => setLightboxImg(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 sm:p-8"
        >
          <div className="relative max-w-5xl w-full aspect-[16/10] rounded-2xl overflow-hidden border border-white/15">
            <Image
              src={lightboxImg.src}
              alt={lightboxImg.title}
              fill
              className="object-contain"
            />
            <div className="absolute bottom-4 left-4 rounded-full bg-black/75 px-4 py-2 text-xs text-white">
              {lightboxImg.title} — {t.projects.closeHint}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
