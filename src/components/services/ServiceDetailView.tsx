"use client";

import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { ServiceItem } from "@/data/services";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { SERVICE_DETAILS_I18N } from "@/i18n/services-translations";

interface ServiceDetailViewProps {
  service: ServiceItem;
  related: ServiceItem[];
}

export function ServiceDetailView({ service, related }: ServiceDetailViewProps) {
  const { t, p, locale } = useLanguage();
  const localizedService = t.services.items[service.slug];
  const extraDetails =
    locale !== "en" ? SERVICE_DETAILS_I18N[locale]?.[service.slug] : undefined;
  const title = localizedService?.title ?? service.title;
  const shortDescription =
    localizedService?.shortDescription ?? service.shortDescription;
  const overview = extraDetails?.overview ?? service.overview;
  const deliverables = extraDetails?.deliverables ?? service.deliverables;
  const timeline = extraDetails?.timeline ?? service.timeline;
  const guarantee = extraDetails?.guarantee ?? service.guarantee;
  const categoryLabel = t.services.categories[service.category];

  return (
    <>
      <PageHeader
        eyebrow={`${categoryLabel} • ${p.serviceDetail.disciplineSuffix}`}
        title={title}
        description={shortDescription}
        breadcrumb={title}
      />

      <section className="bg-[#070709] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white/60 hover:text-[#d4a253] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {p.serviceDetail.backToServices}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/10">
                <Image
                  src={service.heroImage}
                  alt={title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  {p.serviceDetail.scopeHeading}
                </h2>
                <p className="text-base leading-relaxed text-white/75">
                  {overview}
                </p>
              </div>

              {/* Gallery Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.galleryImages.map((img, i) => (
                  <div
                    key={img}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10"
                  >
                    <Image
                      src={img}
                      alt={`${title} ${i + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Specification Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl glass-panel p-8 space-y-6">
                <h3 className="font-display text-xl font-bold text-white">
                  {p.serviceDetail.deliverablesHeading}
                </h3>
                <ul className="space-y-3.5">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-white/80"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#d4a253] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="rounded-2xl bg-white/[0.03] p-4 border border-white/10">
                    <Clock className="h-4 w-4 text-[#d4a253] mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                      {p.serviceDetail.timelineLabel}
                    </p>
                    <p className="font-display text-sm font-bold text-white mt-0.5">
                      {timeline}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.03] p-4 border border-white/10">
                    <ShieldCheck className="h-4 w-4 text-[#d4a253] mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                      {p.serviceDetail.warrantyLabel}
                    </p>
                    <p className="font-display text-sm font-bold text-white mt-0.5">
                      {guarantee}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#1da851] py-4 text-sm font-semibold text-[#070709] hover:brightness-110 transition-all"
                  >
                    <FaWhatsapp className="h-5 w-5" />
                    WhatsApp {COMPANY.phone}
                  </a>
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full border border-white/20 py-4 text-sm font-medium text-white hover:border-[#d4a253] transition-colors"
                  >
                    {p.serviceDetail.requestQuote}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Related Services */}
              <div className="rounded-3xl border border-white/10 bg-[#111216] p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[#d4a253] mb-4">
                  {p.serviceDetail.relatedHeading}
                </p>
                <div className="space-y-3">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/services/${rel.slug}`}
                      className="flex items-center justify-between rounded-xl border border-white/5 bg-white/[0.02] px-4 py-3 text-sm text-white/80 hover:border-[#d4a253]/50 hover:text-[#d4a253] transition-colors"
                    >
                      <span>{t.services.items[rel.slug]?.title ?? rel.title}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
