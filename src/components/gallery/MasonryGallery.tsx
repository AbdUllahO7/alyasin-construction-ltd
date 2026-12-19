"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import lightGallery from "lightgallery";
import lgZoom from "lightgallery/plugins/zoom";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import { Expand, MapPin } from "lucide-react";
import {
  GALLERY_IMAGES,
  MEDIA_CATEGORIES,
  type MediaCategory,
} from "@/data/media";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { GALLERY_I18N } from "@/i18n/gallery-translations";

const BATCH_SIZE = 18;

export function MasonryGallery() {
  const { p, locale } = useLanguage();
  const [category, setCategory] = useState<MediaCategory>("All");
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const galleryRef = useRef<HTMLDivElement>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const filtered =
    category === "All"
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === category);

  const visibleItems = filtered.slice(0, visibleCount);

  // Reset visible count on category change
  useEffect(() => {
    setVisibleCount(BATCH_SIZE);
  }, [category]);

  // Infinite Scroll Observer
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, filtered.length));
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [filtered.length]);

  // Initialize / Refresh LightGallery with Zoom, Swipe, Keyboard Nav, Thumbnails
  useEffect(() => {
    if (!galleryRef.current) return;
    const instance = lightGallery(galleryRef.current, {
      plugins: [lgZoom, lgThumbnail],
      speed: 400,
      selector: ".lg-item",
      download: false,
      mobileSettings: {
        controls: true,
        showCloseIcon: true,
      },
    });
    return () => {
      instance.destroy();
    };
  }, [visibleItems.length, category, locale]);

  return (
    <div className="space-y-10">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {MEDIA_CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? GALLERY_IMAGES.length
                : GALLERY_IMAGES.filter((i) => i.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all cursor-pointer",
                  category === cat
                    ? "bg-gradient-to-r from-[#d4a253] to-[#e27d2d] text-[#070709] font-semibold"
                    : "border border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white"
                )}
              >
                {p.mediaCategories[cat]} ({count})
              </button>
            );
          })}
        </div>

        <p className="font-mono text-xs text-white/50">
          {p.galleryUi.showing} {visibleItems.length} {p.galleryUi.of} {filtered.length} {p.galleryUi.photosLabel}
        </p>
      </div>

      {/* CSS Columns Masonry Grid */}
      <div
        ref={galleryRef}
        className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
      >
        {visibleItems.map((item) => {
          const tr = locale !== "en" ? GALLERY_I18N[locale]?.[item.id] : undefined;
          const title = tr?.title ?? item.title;
          const caption = tr?.caption ?? item.caption;
          return (
          <a
            key={item.id}
            href={item.src}
            data-sub-html={`<h4>${title}</h4><p>${item.location} — ${caption}</p>`}
            className="lg-item group relative block break-inside-avoid overflow-hidden rounded-3xl border border-white/10 bg-[#111216] transition-all hover:border-[#d4a253]/55"
          >
            <div className="relative w-full overflow-hidden">
              <Image
                src={item.src}
                alt={title}
                width={item.width}
                height={item.height}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-black/20 opacity-85 group-hover:opacity-95 transition-opacity" />

              <span className="absolute top-4 left-4 rounded-full bg-black/65 backdrop-blur-md border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[#d4a253]">
                {p.mediaCategories[item.category]}
              </span>

              <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full glass-panel text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="h-4 w-4" />
              </span>

              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-display text-base font-bold text-white leading-snug">
                  {title}
                </p>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/60">
                  <MapPin className="h-3 w-3 text-[#d4a253]" />
                  {item.location}
                </p>
              </div>
            </div>
          </a>
          );
        })}
      </div>

      {/* Infinite Scroll Sentinel */}
      {visibleCount < filtered.length && (
        <div ref={sentinelRef} className="py-10 text-center">
          <button
            type="button"
            onClick={() =>
              setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, filtered.length))
            }
            className="rounded-full border border-white/20 bg-white/[0.04] px-7 py-3 text-xs font-mono uppercase tracking-wider text-white hover:border-[#d4a253] cursor-pointer"
          >
            {p.galleryUi.loadMore} ({filtered.length - visibleCount} {p.galleryUi.remaining})
          </button>
        </div>
      )}
    </div>
  );
}
