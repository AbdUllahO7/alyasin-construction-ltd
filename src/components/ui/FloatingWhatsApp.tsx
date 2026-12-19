"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { cn } from "@/lib/utils";

const MESSAGES = {
  en: {
    label: "WhatsApp Us",
    prefill: "Hello ALYASIN CONSTRUCTION LTD, I would like to request a free site survey.",
  },
  de: {
    label: "WhatsApp",
    prefill: "Hallo ALYASIN CONSTRUCTION LTD, ich möchte eine kostenlose Besichtigung anfragen.",
  },
  fr: {
    label: "WhatsApp",
    prefill: "Bonjour ALYASIN CONSTRUCTION LTD, je souhaite demander une visite technique gratuite.",
  },
  ar: {
    label: "تواصل واتساب",
    prefill: "مرحباً شركة ALYASIN CONSTRUCTION LTD، أود طلب معاينة مجانية لمشروعي.",
  },
} as const;

export function FloatingWhatsApp() {
  const { locale, isRtl } = useLanguage();
  const copy = MESSAGES[locale];
  const href = `${COMPANY.whatsappHref}?text=${encodeURIComponent(copy.prefill)}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${copy.label} ${COMPANY.phone}`}
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.5 }}
      whileHover={{ y: -3, scale: 1.03 }}
      className={cn(
        "fixed bottom-6 z-50 group flex items-center gap-3 rounded-full border border-[#d4a253]/40 bg-[#0b0c10]/90 backdrop-blur-xl px-4 py-3 text-white shadow-[0_14px_40px_rgba(0,0,0,0.65)] hover:border-[#25D366]/70 transition-colors",
        isRtl ? "left-6" : "right-6"
      )}
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-[#070709] shadow-[0_0_20px_rgba(37,211,102,0.45)]">
        <FaWhatsapp className="h-5 w-5" />
        <span className="absolute -inset-1 rounded-full border border-[#25D366]/50 animate-ping opacity-30" />
      </span>

      <span className="hidden sm:block pr-1 text-xs font-medium tracking-wide text-white/90 group-hover:text-[#25D366] transition-colors">
        {copy.label}
      </span>
    </motion.a>
  );
}
