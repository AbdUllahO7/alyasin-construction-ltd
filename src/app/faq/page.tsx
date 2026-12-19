import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about ALYASIN CONSTRUCTION LTD, UK Building Regulations, RSJ steelwork, insurance, warranties, and quotations in Manchester.",
};

export default function FaqPage() {
  return (
    <>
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
