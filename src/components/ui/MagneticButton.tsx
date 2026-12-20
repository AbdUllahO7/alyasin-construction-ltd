"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "outline" | "glass";
  type?: "button" | "submit";
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  className,
  variant = "primary",
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setPos({ x, y });
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
  };

  const baseStyles = cn(
    "relative inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer select-none",
    variant === "primary" &&
      "bg-gradient-to-r from-[#e5a93c] via-[#eab755] to-[#d96b27] text-[#0a192f] font-semibold shadow-[0_10px_30px_rgba(229,169,60,0.3)] hover:shadow-[0_14px_40px_rgba(229,169,60,0.45)]",
    variant === "outline" &&
      "border border-[#0a192f]/25 bg-white/70 text-[#0a192f] hover:border-[#e5a93c] hover:bg-[#e5a93c]/10",
    variant === "glass" &&
      "glass-panel text-[#0a192f] hover:border-[#e5a93c] hover:bg-white",
    className
  );

  const inner = (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: pos.x === 0 && pos.y === 0 ? "transform 0.45s cubic-bezier(0.22,1,0.36,1)" : "none",
      }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} className={baseStyles} aria-label={ariaLabel}>
          {children}
        </Link>
      ) : (
        <button type={type} onClick={onClick} className={baseStyles} aria-label={ariaLabel}>
          {children}
        </button>
      )}
    </div>
  );

  return inner;
}
