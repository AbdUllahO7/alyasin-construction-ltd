import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/PageHeader";
import { VideoShowcaseSection } from "@/components/sections/VideoShowcaseSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Video Showcase (16 Construction Reels)",
  description:
    "Watch 16 on-site construction, roofing, loft conversion, plastering, and commercial fit-out videos from ALYASIN CONSTRUCTION LTD in Manchester.",
  path: "/videos",
  keywords: [
    "construction site videos Manchester",
    "roofing and plastering reels UK",
  ],
});

export default function VideosPage() {
  return (
    <>
      <PageHeader
        pageKey="videos"
        eyebrow="Site Reels • 16 Videos"
        title="Construction Video Showcase"
        description="Hover any card for instant preview or click to open our fullscreen cinema player across roofing, structural extensions, plastering, and commercial fit-outs."
        breadcrumb="Videos"
      />
      <VideoShowcaseSection limit={0} />
      <ContactSection />
    </>
  );
}
