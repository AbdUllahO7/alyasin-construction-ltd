import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURED_PROJECTS } from "@/data/media";
import { COMPANY } from "@/data/company";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";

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
  return {
    title: `${project.title} | ${project.location}`,
    description: project.description,
    openGraph: {
      title: `${project.title} | ${COMPANY.legalName}`,
      description: project.description,
      images: [project.coverImage],
    },
  };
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

  return <ProjectDetailView project={project} related={related} />;
}
