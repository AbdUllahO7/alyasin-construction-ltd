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

      <section className="bg-white text-[#0a192f] py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10 text-sm leading-relaxed text-[#334155]">
          {sections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="font-display text-2xl font-bold text-[#0a192f] mb-3">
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
