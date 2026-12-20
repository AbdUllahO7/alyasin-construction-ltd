import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono, Cairo } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Preloader } from "@/components/ui/Preloader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { COMPANY } from "@/data/company";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500"],
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = COMPANY.website;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  category: "Construction & Property Renovation",
  applicationName: COMPANY.legalName,
  authors: [{ name: COMPANY.legalName, url: SITE_URL }],
  creator: COMPANY.legalName,
  publisher: COMPANY.legalName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  title: {
    default: `${COMPANY.legalName} | Luxury Construction & Property Renovation Manchester`,
    template: `%s | ${COMPANY.legalName}`,
  },
  description:
    "Premier Manchester & North West UK residential and commercial renovation specialists. House extensions, loft conversions, kitchens, bathrooms, roofing, plastering & commercial fit-outs. Company No. 17464761.",
  keywords: [
    "Alyasin Construction Ltd",
    "Manchester construction company",
    "house extensions Manchester",
    "loft conversions Cheshire",
    "property refurbishment M22",
    "commercial fit-out Manchester",
    "luxury home renovation UK",
    "roofing and plastering Manchester",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: COMPANY.legalName,
    title: `${COMPANY.legalName} | Architectural Renovation & Construction`,
    description:
      "Turnkey residential & commercial construction, house extensions, loft conversions, and luxury property refurbishment in Manchester M22 8DA.",
    images: [
      {
        url: "/media/images/extension-finished-luxury-exterior-45.jpeg",
        width: 1600,
        height: 1200,
        alt: "ALYASIN CONSTRUCTION LTD Completed Architectural Extension",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.legalName} | Luxury Construction Manchester`,
    description:
      "Residential & commercial renovation, house extensions, roofing & interior architecture in Greater Manchester.",
    images: ["/media/images/extension-finished-luxury-exterior-45.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "GeneralContractor"],
        "@id": `${SITE_URL}/#organization`,
        name: COMPANY.legalName,
        legalName: COMPANY.legalName,
        alternateName: "alyasinbuild",
        taxID: COMPANY.companyNumber,
        url: SITE_URL,
        logo: `${SITE_URL}/brand/alyasin-logo-mark.png`,
        email: COMPANY.email,
        image: `${SITE_URL}/media/images/extension-finished-luxury-exterior-45.jpeg`,
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY.address.street,
          addressLocality: COMPANY.address.city,
          postalCode: COMPANY.address.postcode,
          addressCountry: "GB",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: COMPANY.address.coordinates.lat,
          longitude: COMPANY.address.coordinates.lng,
        },
        areaServed: COMPANY.serviceAreas,
        sameAs: [
          COMPANY.socials.facebook,
          COMPANY.socials.instagram,
          COMPANY.socials.tiktok,
        ],
        openingHours: "Mo-Sa 07:30-19:00",
        priceRange: "£££",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: COMPANY.legalName,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: ["en-GB", "de", "fr", "ar"],
      },
    ],
  };

  return (
    <html
      lang="en-GB"
      className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable} ${cairo.variable}`}
    >
      <body className="bg-[#f7f5f0] text-[#0a192f] antialiased selection:bg-[#e5a93c]/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <SmoothScrollProvider>
            <Preloader />
            <ScrollProgress />
            <CustomCursor />
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <FloatingWhatsApp />
          </SmoothScrollProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
