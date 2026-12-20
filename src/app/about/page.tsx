import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StatisticsBand } from "@/components/sections/StatisticsBand";
import { COMPANY } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Company & UK Registration",
  description: `${COMPANY.legalName} (Companies House No. ${COMPANY.companyNumber}) — Registered UK residential & commercial construction specialists based at Mullacre Rd, Manchester M22 8DA.`,
  path: "/about",
  keywords: [
    "Companies House 17464761",
    "registered builders Manchester",
    "construction company M22 8DA",
  ],
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        pageKey="about"
        eyebrow={`Registered UK Practice • Co. No. ${COMPANY.companyNumber}`}
        title={`About ${COMPANY.legalName}`}
        description={COMPANY.story.lead}
        breadcrumb="About"
      />
      <AboutSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <StatisticsBand />
    </>
  );
}
