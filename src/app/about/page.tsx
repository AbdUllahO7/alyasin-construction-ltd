import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { StatisticsBand } from "@/components/sections/StatisticsBand";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "About Company",
  description: `${COMPANY.legalName} (Company No. ${COMPANY.companyNumber}) — Registered UK residential & commercial construction specialists in Manchester M22 8DA.`,
};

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
