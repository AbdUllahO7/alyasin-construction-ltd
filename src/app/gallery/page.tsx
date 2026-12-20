import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Project Photo Gallery (49 Site Photographs)",
  description:
    "Interactive masonry photo gallery showcasing real extensions, roofing, plastering, porcelain bathrooms, commercial fit-outs, and landscaping by ALYASIN CONSTRUCTION LTD.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        pageKey="gallery"
        eyebrow="Visual Archive • 49 Site Photographs"
        title="Architectural & Site Photography Gallery"
        description="Filter by trade discipline, scroll infinitely, and open any photograph in our fullscreen zoomable LightGallery viewer with swipe and keyboard navigation."
        breadcrumb="Gallery"
      />
      <section className="bg-[#f7f5f0] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MasonryGallery />
        </div>
      </section>
      <ContactSection />
    </>
  );
}
