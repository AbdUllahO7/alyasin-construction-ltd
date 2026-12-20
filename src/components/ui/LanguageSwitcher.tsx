"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { LOCALE_LABELS, type Locale } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

const LOCALES: Locale[] = ["en", "de", "fr", "ar"];

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border border-[#0a192f]/15 bg-[#0a192f]/[0.04] p-1",
        className
      )}
    >
      <Globe className="ml-1.5 mr-1 h-3.5 w-3.5 text-[#c98a1e] hidden sm:block" />
      {LOCALES.map((loc) => {
        const active = locale === loc;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => setLocale(loc)}
            aria-pressed={active}
            title={LOCALE_LABELS[loc].name}
            className={cn(
              "rounded-full px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition-all cursor-pointer",
              active
                ? "bg-[#0a192f] text-[#e5a93c]"
                : "text-[#0a192f]/70 hover:text-[#0a192f]"
            )}
          >
            {LOCALE_LABELS[loc].code}
          </button>
        );
      })}
    </div>
  );
}
