import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "17 Construction & Renovation Services",
  description:
    "Explore all 17 residential and commercial construction services by ALYASIN CONSTRUCTION LTD in Manchester & Cheshire: house extensions, loft conversions, kitchens, bathrooms, roofing, plastering & fit-outs.",
  path: "/services",
  keywords: [
    "house renovation services Manchester",
    "plastering and tiling Cheshire",
    "office fit-out Manchester",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        pageKey="services"
        eyebrow="17 Specialist Disciplines"
        title="Residential & Commercial Construction Services"
        description="Every discipline is delivered in-house by vetted UK tradespeople, structural engineers, and dedicated project managers under a single fixed-price contract."
        breadcrumb="Services"
      />
      <ServicesSection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}
