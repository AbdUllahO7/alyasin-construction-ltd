import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { VideoShowcaseSection } from "@/components/sections/VideoShowcaseSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { StatisticsBand } from "@/components/sections/StatisticsBand";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildPageMetadata } from "@/lib/seo";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = buildPageMetadata({
  title: `${COMPANY.legalName} | Luxury Construction & Property Renovation Manchester`,
  description:
    "Premier Manchester & Cheshire residential and commercial construction specialists. House extensions, loft conversions, complete house renovations, kitchens, bathrooms, roofing & fit-outs. Company No. 17464761.",
  path: "/",
  keywords: [
    "loft conversions Manchester",
    "kitchen renovation Manchester",
    "bathroom renovation Didsbury",
    "roofing contractor Manchester",
    "commercial fit-out Greater Manchester",
  ],
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection limit={9} />
      <WhyChooseUsSection />
      <FeaturedProjectsSection />
      <BeforeAfterSection />
      <VideoShowcaseSection limit={6} />
      <ProcessSection />
      <TestimonialsSection />
      <StatisticsBand />
      <FaqSection />
      <ContactSection />
    </>
  );
}
