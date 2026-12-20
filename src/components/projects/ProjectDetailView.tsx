"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import lightGallery from "lightgallery";
import lgZoom from "lightgallery/plugins/zoom";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Expand,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import type { FeaturedProject } from "@/data/media";
import { COMPANY } from "@/data/company";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { PROJECTS_I18N } from "@/i18n/showcase-translations";

const UI_COPY = {
  en: {
    back: "Back to All Projects",
    galleryHeading: "Project Site Photography",
    specsHeading: "Execution Specifications",
    locationLabel: "Location",
    yearLabel: "Completion Year",
    scopeLabel: "Technical Scope",
    warrantyLabel: "Quality Backing",
    warrantyValue: "10-Year Structural Guarantee",
    standards: [
      "UK Building Regulations & Building Control Inspected",
      "Laser-leveled structural & finishing tolerances",
      "Fixed-price contract with zero hidden variations",
    ],
    whatsappBtn: "Discuss Similar Project on WhatsApp",
    quoteBtn: "Request Site Survey",
    moreProjects: "Other Signature Projects",
  },
  de: {
    back: "Zurück zu allen Projekten",
    galleryHeading: "Projekt-Fotogalerie",
    specsHeading: "Ausführungsspezifikationen",
    locationLabel: "Standort",
    yearLabel: "Fertigstellung",
    scopeLabel: "Leistungsumfang",
    warrantyLabel: "Qualitätsgarantie",
    warrantyValue: "10 Jahre Strukturgarantie",
    standards: [
      "Geprüft nach britischen Building Regulations",
      "Lasernivellierte Rohbau- & Ausbautoleranzen",
      "Verbindlicher Festpreis ohne versteckte Nachträge",
    ],
    whatsappBtn: "Ähnliches Projekt per WhatsApp besprechen",
    quoteBtn: "Besichtigung anfordern",
    moreProjects: "Weitere Referenzprojekte",
  },
  fr: {
    back: "Retour à tous les projets",
    galleryHeading: "Galerie Photo du Projet",
    specsHeading: "Spécifications d'Exécution",
    locationLabel: "Localisation",
    yearLabel: "Année d'Achèvement",
    scopeLabel: "Périmètre Technique",
    warrantyLabel: "Garantie Qualité",
    warrantyValue: "Garantie Structurelle 10 Ans",
    standards: [
      "Conforme aux normes UK Building Regulations",
      "Tolérances structurelles et finitions au laser",
      "Contrat à prix fixe sans frais cachés",
    ],
    whatsappBtn: "Discuter d'un projet similaire sur WhatsApp",
    quoteBtn: "Demander une visite",
    moreProjects: "Autres Projets Phares",
  },
  ar: {
    back: "العودة إلى جميع المشاريع",
    galleryHeading: "معرض صور المشروع",
    specsHeading: "مواصفات التنفيذ",
    locationLabel: "الموقع",
    yearLabel: "سنة الإنجاز",
    scopeLabel: "نطاق الأعمال",
    warrantyLabel: "الضمان والجودة",
    warrantyValue: "ضمان إنشائي لمدة 10 سنوات",
    standards: [
      "منفذ ومعتمد وفق أنظمة البناء البريطانية Building Control",
      "دقة إنشائية وتشطيبات موزونة بأجهزة الليزر",
      "عقد بسعر ثابت وواضح دون أي تكاليف خفية",
    ],
    whatsappBtn: "ناقش مشروعاً مشابهاً عبر واتساب",
    quoteBtn: "اطلب معاينة للموقع",
    moreProjects: "مشاريع مميزة أخرى",
  },
} as const;

export function ProjectDetailView({
  project,
  related,
}: {
  project: FeaturedProject;
  related: FeaturedProject[];
}) {
  const { p, locale } = useLanguage();
  const galleryRef = useRef<HTMLDivElement>(null);

  const copy = UI_COPY[locale];
  const tr = locale !== "en" ? PROJECTS_I18N[locale]?.[project.id] : undefined;
  const title = tr?.title ?? project.title;
  const description = tr?.description ?? project.description;
  const scope = tr?.scope ?? project.scope;
  const categoryLabel = p.mediaCategories[project.category];

  useEffect(() => {
    if (!galleryRef.current) return;
    const instance = lightGallery(galleryRef.current, {
      plugins: [lgZoom, lgThumbnail],
      speed: 350,
      selector: ".proj-lg-item",
      download: false,
    });
    return () => {
      instance.destroy();
    };
  }, [project.id]);

  return (
    <>
      <PageHeader
        eyebrow={`${categoryLabel} • ${project.location}`}
        title={title}
        description={description}
        breadcrumb={title}
      />

      <section className="bg-[#f7f5f0] text-[#0a192f] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#475569] hover:text-[#c98a1e] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              {copy.back}
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Gallery & Overview */}
            <div className="lg:col-span-7 space-y-8">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#0a192f]/10 shadow-lg">
                <Image
                  src={project.coverImage}
                  alt={title}
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0a192f] mb-5">
                  {copy.galleryHeading}
                </h2>
                <div
                  ref={galleryRef}
                  className="grid grid-cols-1 sm:grid-cols-3 gap-4"
                >
                  {project.images.map((img, i) => (
                    <a
                      key={img}
                      href={img}
                      data-sub-html={`<h4>${title}</h4><p>${project.location}</p>`}
                      className="proj-lg-item group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#0a192f]/10 block shadow-sm"
                    >
                      <Image
                        src={img}
                        alt={`${title} ${i + 1}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#0a192f]/85 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Specs Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-white border border-[#0a192f]/10 p-8 space-y-6 shadow-[0_20px_50px_rgba(10,25,47,0.07)]">
                <h3 className="font-display text-xl font-bold text-[#0a192f]">
                  {copy.specsHeading}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#f7f5f0] p-4 border border-[#0a192f]/10">
                    <MapPin className="h-4 w-4 text-[#c98a1e] mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748b]">
                      {copy.locationLabel}
                    </p>
                    <p className="font-display text-sm font-bold text-[#0a192f] mt-0.5">
                      {project.location}
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#f7f5f0] p-4 border border-[#0a192f]/10">
                    <Calendar className="h-4 w-4 text-[#c98a1e] mb-2" />
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#64748b]">
                      {copy.yearLabel}
                    </p>
                    <p className="font-display text-sm font-bold text-[#0a192f] mt-0.5">
                      {project.year}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#f7f5f0] p-4 border border-[#0a192f]/10">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[#c98a1e] font-semibold">
                    {copy.scopeLabel}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#0a192f]">
                    {scope}
                  </p>
                </div>

                <ul className="space-y-3 pt-2">
                  {copy.standards.map((st) => (
                    <li
                      key={st}
                      className="flex items-start gap-3 text-sm text-[#334155]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#e5a93c] shrink-0 mt-1" />
                      <span>{st}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center gap-3 rounded-2xl bg-[#0a192f] border border-[#e5a93c]/30 p-4 text-white">
                  <ShieldCheck className="h-5 w-5 text-[#e5a93c] shrink-0" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#e5a93c]">
                      {copy.warrantyLabel}
                    </p>
                    <p className="text-xs font-semibold text-white">
                      {copy.warrantyValue}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href={`${COMPANY.whatsappHref}?text=${encodeURIComponent(
                      `Hello ALYASIN CONSTRUCTION LTD, I am interested in a project similar to "${project.title}" (${project.location}).`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#25D366] to-[#1da851] py-4 text-sm font-semibold text-[#0a192f] hover:brightness-110 transition-all"
                  >
                    <FaWhatsapp className="h-5 w-5" />
                    {copy.whatsappBtn}
                  </a>
                  <Link
                    href="/contact"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0a192f] py-4 text-sm font-semibold text-[#e5a93c] hover:bg-[#13294b] transition-colors"
                  >
                    {copy.quoteBtn}
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Related Projects */}
              <div className="rounded-3xl border border-[#0a192f]/10 bg-white p-6 shadow-sm">
                <p className="font-mono text-xs uppercase tracking-widest text-[#c98a1e] font-semibold mb-4">
                  {copy.moreProjects}
                </p>
                <div className="space-y-3">
                  {related.map((rel) => {
                    const relTr =
                      locale !== "en" ? PROJECTS_I18N[locale]?.[rel.id] : undefined;
                    return (
                      <Link
                        key={rel.id}
                        href={`/projects/${rel.id}`}
                        className="flex items-center justify-between rounded-xl border border-[#0a192f]/10 bg-[#f7f5f0] px-4 py-3 text-sm text-[#0a192f] hover:border-[#e5a93c] hover:text-[#c98a1e] transition-colors"
                      >
                        <span>{relTr?.title ?? rel.title}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0" />
                      </Link>
                    );
                  })}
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
