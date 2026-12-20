import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ReviewsInteractiveSection } from "@/components/sections/ReviewsInteractiveSection";
import { StatisticsBand } from "@/components/sections/StatisticsBand";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Client Testimonials & Reviews",
  description:
    "Read verified client reviews from homeowners and commercial developers across Didsbury, Altrincham, Wythenshawe, Sale, and Greater Manchester.",
  path: "/testimonials",
  keywords: [
    "Alyasin Construction reviews",
    "trusted builders Manchester",
  ],
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHeader
        pageKey="testimonials"
        eyebrow="Client Reputation"
        title="What Our Clients Say"
        description="99% client satisfaction across residential extensions, complete house renovations, roofing restorations, and commercial fit-outs."
        breadcrumb="Testimonials"
      />
      <ReviewsInteractiveSection />
      <TestimonialsSection />
      <StatisticsBand />
      <ContactSection />
    </>
  );
}
