import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { FEATURED_PROJECTS } from "@/data/media";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://alyasinconstruction.co.uk";
  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/projects",
    "/gallery",
    "/videos",
    "/testimonials",
    "/faq",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.85,
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const projectRoutes = FEATURED_PROJECTS.map((p) => ({
    url: `${baseUrl}/projects/${p.id}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.78,
  }));

  return [...staticRoutes, ...serviceRoutes, ...projectRoutes];
}
