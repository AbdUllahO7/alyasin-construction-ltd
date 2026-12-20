import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Featured Projects & Case Studies",
  description:
    "Explore completed house extensions, roof restorations, bespoke media walls, luxury bathrooms, and commercial fit-outs across Manchester and Cheshire.",
  path: "/projects",
  keywords: [
    "Manchester extension case studies",
    "before and after house renovation UK",
  ],
});

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        pageKey="projects"
        eyebrow="Portfolio"
        title="Signature Residential & Commercial Projects"
        description="Real site photography and completed architectural transformations delivered across Greater Manchester, Cheshire, and the North West."
        breadcrumb="Projects"
      />
      <FeaturedProjectsSection />
      <BeforeAfterSection />
      <ContactSection />
    </>
  );
}
