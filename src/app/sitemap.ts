import type { MetadataRoute } from "next";
import { getAllProjectSlugs } from "@/data/projects";

const siteUrl = "https://levanvu.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/tech-stack`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/coding-journey`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = getAllProjectSlugs().map((slug) => ({
    url: `${siteUrl}/projects/${slug}`,
    changeFrequency: "yearly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
