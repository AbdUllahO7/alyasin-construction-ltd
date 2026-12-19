"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel: string;
  afterLabel: string;
  title: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel,
  afterLabel,
  title,
}: BeforeAfterSliderProps) {
  const { t } = useLanguage();
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, x)));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={(e) => {
        if (e.buttons === 1) updatePosition(e.clientX);
      }}
      onTouchMove={(e) => {
        if (e.touches[0]) updatePosition(e.touches[0].clientX);
      }}
      onClick={(e) => updatePosition(e.clientX)}
      role="slider"
      aria-label={`Before and after comparison for ${title}`}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPosition((p) => Math.max(4, p - 4));
        if (e.key === "ArrowRight") setPosition((p) => Math.min(96, p + 4));
      }}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/15 bg-[#0c0d11] select-none cursor-ew-resize group shadow-2xl"
    >
      {/* After Image (Full Background) */}
      <Image
        src={afterSrc}
        alt={`${title} - ${afterLabel}`}
        fill
        sizes="(max-width: 768px) 100vw, 60vw"
        className="object-cover"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <Image
          src={beforeSrc}
          alt={`${title} - ${beforeLabel}`}
          fill
          sizes="(max-width: 768px) 100vw, 60vw"
          className="object-cover"
        />
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white">
        {t.beforeAfter.before} • {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#d4a253] px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#070709]">
        {t.beforeAfter.after} • {afterLabel}
      </span>

      {/* Divider Line & Handle */}
      <div
        className="pointer-events-none absolute inset-y-0 w-[2px] bg-[#d4a253] shadow-[0_0_20px_rgba(212,162,83,0.9)]"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#d4a253] bg-[#070709]/90 text-[#d4a253] shadow-xl transition-transform group-hover:scale-110">
          <MoveHorizontal className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
