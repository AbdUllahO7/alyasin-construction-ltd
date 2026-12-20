import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { COMPANY } from "@/data/company";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about ALYASIN CONSTRUCTION LTD, UK Building Regulations, RSJ steelwork, insurance, warranties, and quotations in Manchester.",
  path: "/faq",
  keywords: [
    "building regulations Manchester FAQ",
    "RSJ beam installation cost UK",
  ],
});

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: COMPANY.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <PageHeader
        pageKey="faq"
        eyebrow="Technical & Commercial Guidance"
        title="Frequently Asked Questions"
        description="Clear answers on UK Building Control, structural guarantees, fixed-price schedules, and how we manage your renovation from survey to handover."
        breadcrumb="FAQ"
      />
      <FaqSection />
      <ContactSection />
    </>
  );
}
