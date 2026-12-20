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
    <section className="relative bg-[#f7f5f0] text-[#0a192f] pt-36 pb-16 sm:pt-44 sm:pb-20 border-b border-[#0a192f]/10 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-80" />
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#e5a93c]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-[#475569]">
          <Link href="/" className="hover:text-[#c98a1e] transition-colors">
            {p.homeLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#c98a1e] font-semibold">{localized?.breadcrumb ?? breadcrumb}</span>
        </nav>

        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#c98a1e] font-semibold">
          {localized?.eyebrow ?? eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#0a192f] max-w-4xl">
          {localized?.title ?? title}
        </h1>
        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#475569]">
          {localized?.description ?? description}
        </p>
      </div>
    </section>
  );
}
