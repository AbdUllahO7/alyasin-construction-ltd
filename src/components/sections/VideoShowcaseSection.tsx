"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Play, X, ArrowUpRight } from "lucide-react";
import { VIDEO_ITEMS, type VideoItem } from "@/data/media";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { VIDEOS_I18N } from "@/i18n/showcase-translations";

const VIDEO_CATS = [
  "All",
  "Roofing",
  "Extensions",
  "Plastering & Interiors",
  "Commercial",
] as const;

export function VideoShowcaseSection({ limit = 6 }: { limit?: number }) {
  const { t, p, locale } = useLanguage();
  const [category, setCategory] = useState<(typeof VIDEO_CATS)[number]>("All");
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  const filtered =
    category === "All"
      ? VIDEO_ITEMS
      : VIDEO_ITEMS.filter((v) => v.category === category);

  const items = limit && category === "All" ? filtered.slice(0, limit) : filtered;

  return (
    <section id="videos" className="relative bg-[#f7f5f0] text-[#0a192f] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c98a1e] font-semibold">
              {t.videos.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#0a192f]">
              {t.videos.heading}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {VIDEO_CATS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-medium uppercase tracking-wider transition-all cursor-pointer",
                  category === cat
                    ? "bg-[#0a192f] text-[#e5a93c] font-semibold"
                    : "border border-[#0a192f]/15 bg-white text-[#0a192f]/75 hover:border-[#e5a93c] hover:text-[#0a192f]"
                )}
              >
                {p.mediaCategories[cat]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              onOpen={() => setActiveVideo(video)}
            />
          ))}
        </div>

        {limit && (
          <div className="mt-12 text-center">
            <Link
              href="/videos"
              className="inline-flex items-center gap-2 rounded-full bg-[#0a192f] px-7 py-4 text-sm font-semibold text-[#e5a93c] hover:bg-[#13294b] transition-colors shadow-md"
            >
              {t.videos.watchAll}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Fullscreen Video Modal */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-xl p-4 sm:p-8"
          onClick={() => setActiveVideo(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#0c0d11] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-[#d4a253]">
                  {p.mediaCategories[activeVideo.category]} • {activeVideo.duration}
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  {(locale !== "en" && VIDEOS_I18N[locale]?.[activeVideo.id]?.title) || activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white hover:border-[#d4a253] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-black flex items-center justify-center max-h-[75vh]">
              <video
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[72vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function VideoCard({
  video,
  onOpen,
}: {
  video: VideoItem;
  onOpen: () => void;
}) {
  const { p, locale } = useLanguage();
  const vidRef = useRef<HTMLVideoElement>(null);
  const tr = locale !== "en" ? VIDEOS_I18N[locale]?.[video.id] : undefined;

  const handleMouseEnter = () => {
    vidRef.current?.play().catch(() => {});
  };

  const handleMouseLeave = () => {
    if (vidRef.current) {
      vidRef.current.pause();
      vidRef.current.currentTime = 0;
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111216] cursor-pointer transition-all hover:border-[#d4a253]/50"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
        <video
          ref={vidRef}
          src={video.src}
          poster={video.poster}
          muted
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-black/25" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full glass-panel text-[#d4a253] transition-transform duration-300 group-hover:scale-110">
            <Play className="h-5 w-5 fill-[#d4a253]" />
          </div>
        </div>

        <span className="absolute top-4 left-4 rounded-full bg-black/65 backdrop-blur-md border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
          {p.mediaCategories[video.category]}
        </span>
        <span className="absolute top-4 right-4 rounded-full bg-[#d4a253] px-2.5 py-1 font-mono text-[10px] font-bold text-[#070709]">
          {video.duration}
        </span>

        <div className="absolute bottom-5 left-5 right-5">
          <h3 className="font-display text-lg font-bold text-white">
            {tr?.title ?? video.title}
          </h3>
          <p className="mt-1 text-xs text-white/70 line-clamp-2">
            {tr?.description ?? video.description}
          </p>
        </div>
      </div>
    </div>
  );
}
