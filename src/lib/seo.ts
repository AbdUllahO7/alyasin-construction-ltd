import type { Metadata } from "next";
import { COMPANY } from "@/data/company";

export const SITE_URL = COMPANY.website;

const DEFAULT_OG_IMAGE = "/media/images/extension-finished-luxury-exterior-45.jpeg";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  image = DEFAULT_OG_IMAGE,
}: PageMetadataOptions): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  const fullTitle = path === "/" ? title : `${title} | ${COMPANY.legalName}`;

  return {
    title,
    description,
    keywords: [
      "ALYASIN CONSTRUCTION LTD",
      "alyasinbuild",
      "builders Manchester",
      "house extensions Manchester",
      "property renovation Manchester M22",
      "Cheshire builders",
      ...keywords,
    ],
    alternates: {
      canonical: path,
      languages: {
        "en-GB": path,
        de: path,
        fr: path,
        ar: path,
        "x-default": path,
      },
    },
    openGraph: {
      type: "website",
      locale: "en_GB",
      url,
      siteName: COMPANY.legalName,
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 900,
          alt: `${title} — ${COMPANY.legalName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
