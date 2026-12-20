import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURED_PROJECTS } from "@/data/media";
import { COMPANY } from "@/data/company";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";
import { buildPageMetadata, SITE_URL } from "@/lib/seo";

export async function generateStaticParams() {
  return FEATURED_PROJECTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };
  return buildPageMetadata({
    title: `${project.title} — ${project.location}`,
    description: project.description,
    path: `/projects/${project.id}`,
    image: project.coverImage,
    keywords: [project.category, project.location, "UK construction case study"],
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = FEATURED_PROJECTS.find((p) => p.id === id);
  if (!project) notFound();

  const related = FEATURED_PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: `${SITE_URL}${project.coverImage}`,
    creator: {
      "@type": "Organization",
      name: COMPANY.legalName,
    },
    locationCreated: project.location,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ProjectDetailView project={project} related={related} />
    </>
  );
}
