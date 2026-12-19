"use client";

import { PageHeader } from "@/components/ui/PageHeader";
import { useLanguage } from "@/components/providers/LanguageProvider";

export function LegalPageView({ type }: { type: "privacy" | "terms" }) {
  const { p } = useLanguage();
  const sections = type === "privacy" ? p.privacySections : p.termsSections;
  const pageMeta = type === "privacy" ? p.pages.privacy : p.pages.terms;

  return (
    <>
      <PageHeader
        pageKey={type}
        eyebrow={pageMeta.eyebrow}
        title={pageMeta.title}
        description={pageMeta.description}
        breadcrumb={pageMeta.breadcrumb}
      />

      <section className="bg-[#070709] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10 text-sm leading-relaxed text-white/75">
          {sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="font-display text-2xl font-bold text-white mb-3">
                {sec.heading}
              </h2>
              <p>{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
