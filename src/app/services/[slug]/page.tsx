import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, getServiceBySlug } from "@/data/services";
import { COMPANY } from "@/data/company";
import { ServiceDetailView } from "@/components/services/ServiceDetailView";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export async function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return buildPageMetadata({
    title: `${service.title} Manchester & Cheshire`,
    description: `${service.shortDescription} Delivered by ${COMPANY.legalName} with ${service.guarantee}.`,
    path: `/services/${service.slug}`,
    image: service.heroImage,
    keywords: [
      `${service.title} Manchester`,
      `${service.title} Cheshire`,
      `${service.category} construction UK`,
    ],
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.overview,
    serviceType: service.category,
    provider: {
      "@type": "GeneralContractor",
      name: COMPANY.legalName,
      url: SITE_URL,
    },
    areaServed: COMPANY.serviceAreas,
    url: `${SITE_URL}/services/${service.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetailView service={service} related={related} />
    </>
  );
}
