"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Clock, ShieldCheck, ArrowUpRight, Mail, FileDown } from "lucide-react";
import { FaWhatsapp, FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { COMPANY } from "@/data/company";
import { SERVICES } from "@/data/services";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function Footer() {
  const { t, locale } = useLanguage();

  return (
    <footer className="relative border-t border-[#0a192f]/15 bg-[#081424] text-white overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        {/* Top CTA Banner */}
        <div className="mb-16 rounded-3xl border border-[#e5a93c]/25 bg-[#0d1f3a] p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#d4a253]">
              {t.footer.ctaEyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              {t.footer.ctaHeading}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/65">
              {t.footer.ctaBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#d4a253] to-[#e27d2d] px-7 py-4 text-sm font-semibold text-[#070709] shadow-lg hover:brightness-110 transition-all"
            >
              <FaWhatsapp className="h-4 w-4" />
              <span>{t.nav.callPrefix === "اتصل" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}</span>
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 text-sm font-medium text-white hover:border-[#d4a253] transition-colors"
            >
              {t.footer.requestSurvey}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/brand/alyasin-logo-mark.png"
                alt="ALYASIN CONSTRUCTION LTD Logo"
                width={48}
                height={42}
                className="h-11 w-12 rounded-xl object-cover border border-[#e5a93c]/50 shadow-md"
              />
              <div>
                <p className="font-display font-bold tracking-[0.16em] text-white">
                  {COMPANY.legalName}
                </p>
                <p className="font-mono text-[10px] tracking-widest text-[#d4a253]">
                  CO. NO. {COMPANY.companyNumber}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              {t.footer.brandSummary}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-white/70">
                <ShieldCheck className="h-4 w-4 text-[#d4a253]" />
                {t.footer.registeredIn}
              </div>
              <a
                href="/docs/ALYACIN.pdf"
                download="ALYASIN-CONSTRUCTION-LTD-Certificate.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#d4a253]/35 bg-[#d4a253]/10 px-3.5 py-1.5 text-xs font-medium text-[#d4a253] hover:bg-[#d4a253] hover:text-[#070709] transition-colors"
              >
                <FileDown className="h-3.5 w-3.5" />
                {locale === "ar"
                  ? "تحميل ملف الشركة (PDF)"
                  : locale === "de"
                  ? "Firmenprofil (PDF)"
                  : locale === "fr"
                  ? "Profil PDF"
                  : "Company PDF"}
              </a>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={COMPANY.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:border-[#e5a93c] hover:text-[#e5a93c] transition-colors"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a
                href={COMPANY.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:border-[#e5a93c] hover:text-[#e5a93c] transition-colors"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href={COMPANY.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white/80 hover:border-[#e5a93c] hover:text-[#e5a93c] transition-colors"
              >
                <FaTiktok className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Core Services */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a253] mb-5">
              {t.footer.coreServices}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              {SERVICES.slice(0, 7).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#d4a253] transition-colors"
                  >
                    {t.services.items[service.slug]?.title ?? service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a253] mb-5">
              {t.footer.explore}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/65">
              <li><Link href="/about" className="hover:text-[#d4a253] transition-colors">{t.nav.about}</Link></li>
              <li><Link href="/services" className="hover:text-[#d4a253] transition-colors">{t.nav.services}</Link></li>
              <li><Link href="/projects" className="hover:text-[#d4a253] transition-colors">{t.nav.projects}</Link></li>
              <li><Link href="/gallery" className="hover:text-[#d4a253] transition-colors">{t.nav.gallery} (49)</Link></li>
              <li><Link href="/videos" className="hover:text-[#d4a253] transition-colors">{t.nav.videos} (16)</Link></li>
              <li><Link href="/testimonials" className="hover:text-[#d4a253] transition-colors">{t.testimonials.eyebrow}</Link></li>
              <li><Link href="/faq" className="hover:text-[#d4a253] transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#d4a253] mb-5">
              {t.footer.headquarters}
            </h3>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#d4a253] shrink-0 mt-1" />
                <span>{COMPANY.address.full}</span>
              </li>
              <li className="flex items-center gap-3">
                <FaWhatsapp className="h-4 w-4 text-[#25D366] shrink-0" />
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors"
                >
                  {t.nav.callPrefix === "اتصل" ? "راسلنا على واتساب" : "Chat on WhatsApp"}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#d4a253] shrink-0" />
                <a href={`mailto:${COMPANY.email}`} className="hover:text-[#d4a253] transition-colors break-all">
                  {COMPANY.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#d4a253] shrink-0" />
                <span>{COMPANY.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <p>
            © {new Date().getFullYear()} {COMPANY.legalName} (Company No. {COMPANY.companyNumber}).{" "}
            {t.footer.rights}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
