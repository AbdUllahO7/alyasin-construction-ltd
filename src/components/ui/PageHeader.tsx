"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { PagesDictionary } from "@/i18n/pages-dictionary";

interface PageHeaderProps {
  pageKey?: keyof PagesDictionary["pages"];
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageHeader({
  pageKey,
  eyebrow,
  title,
  description,
  breadcrumb,
}: PageHeaderProps) {
  const { p } = useLanguage();
  const localized = pageKey ? p.pages[pageKey] : null;

  return (
    <section className="relative bg-[#070709] pt-36 pb-16 sm:pt-44 sm:pb-20 border-b border-white/10 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-50" />
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#d4a253]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-white/50">
          <Link href="/" className="hover:text-[#d4a253] transition-colors">
            {p.homeLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#d4a253]">{localized?.breadcrumb ?? breadcrumb}</span>
        </nav>

        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#d4a253]">
          {localized?.eyebrow ?? eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl font-bold tracking-tight text-white max-w-4xl">
          {localized?.title ?? title}
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-white/70">
          {localized?.description ?? description}
        </p>
      </div>
    </section>
  );
}
