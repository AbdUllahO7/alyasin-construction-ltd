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

      <section className="bg-[#f7f5f0] text-[#0a192f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#475569] hover:text-[#c98a1e] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {p.serviceDetail.backToServices}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#0a192f]/10 shadow-lg">
                <Image
                  src={service.heroImage}
                  alt={title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0a192f]">
                  {p.serviceDetail.scopeHeading}
                </h2>
                <p className="text-base leading-relaxed text-[#334155]">
                  {overview}
                </p>
              </div>

              {/* Gallery Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.galleryImages.map((img, i) => (
                  <div
                    key={img}
                    className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#0a192f]/10 shadow-sm"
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
              <div className="rounded-3xl bg-white border border-[#0a192f]/10 p-8 space-y-6 shadow-[0_20px_50px_rgba(10,25,47,0.07)]">
                <h3 className="font-display text-xl font-bold text-[#0a192f]">
                  {p.serviceDetail.deliverablesHeading}
                </h3>
                <ul className="space-y-3.5">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#334155]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#e5a93c] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#0a192f]/10">
                  <div className="rounded-2xl bg-[#f7f5f0] p-4 border border-[#0a192f]/10">
                    <Clock className="h-4 w-4 text-[#c98a1e] mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748b]">
                      {p.serviceDetail.timelineLabel}
                    </p>
                    <p className="font-display text-sm font-bold text-[#0a192f] mt-0.5">
                      {timeline}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#f7f5f0] p-4 border border-[#0a192f]/10">
                    <ShieldCheck className="h-4 w-4 text-[#c98a1e] mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748b]">
                      {p.serviceDetail.warrantyLabel}
                    </p>
                    <p className="font-display text-sm font-bold text-[#0a192f] mt-0.5">
                      {guarantee}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#1da851] py-4 text-sm font-semibold text-[#0a192f] hover:brightness-110 transition-all"
                  >
                    <FaWhatsapp className="h-5 w-5" />
                    <span>
                      {locale === "ar"
                        ? "تواصل عبر واتساب"
                        : locale === "de"
                        ? "Per WhatsApp anfragen"
                        : locale === "fr"
                        ? "Contacter sur WhatsApp"
                        : "Chat on WhatsApp"}
                    </span>
                  </a>
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0a192f] py-4 text-sm font-semibold text-[#e5a93c] hover:bg-[#13294b] transition-colors"
                  >
                    {p.serviceDetail.requestQuote}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Related Services */}
              <div className="rounded-3xl border border-[#0a192f]/10 bg-white p-6 shadow-sm">
                <p className="font-mono text-xs uppercase tracking-widest text-[#c98a1e] font-semibold mb-4">
                  {p.serviceDetail.relatedHeading}
                </p>
                <div className="space-y-3">
                  {related.map((rel) => (
                    <Link
                      key={rel.slug}
                      href={`/services/${rel.slug}`}
                      className="flex items-center justify-between rounded-xl border border-[#0a192f]/10 bg-[#f7f5f0] px-4 py-3 text-sm text-[#0a192f] hover:border-[#e5a93c] hover:text-[#c98a1e] transition-colors"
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
