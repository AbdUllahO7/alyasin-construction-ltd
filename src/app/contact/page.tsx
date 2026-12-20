import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us & Book Site Survey",
  description: `Contact ${COMPANY.legalName} via WhatsApp or ${COMPANY.email} at ${COMPANY.address.full} for a free architectural survey and fixed-price quotation.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        pageKey="contact"
        eyebrow="Manchester M22 8DA • United Kingdom"
        title="Book Your On-Site Architectural Survey"
        description="Speak directly with our construction director or submit your project brief for a fixed-price, itemised quotation within 48 hours."
        breadcrumb="Contact"
      />
      <ContactSection />
    </>
  );
}
