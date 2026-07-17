import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllProjectSlugs, getProjectBySlug } from "@/data/projects";
import { ProjectHero } from "@/components/projects/project-hero";
import { ProjectOverview } from "@/components/projects/project-overview";
import { ProjectFeatures } from "@/components/projects/project-features";
import { ProjectArchitecture } from "@/components/projects/project-architecture";
import { ProjectDatabase } from "@/components/projects/project-database";
import { ProjectFolderStructure } from "@/components/projects/project-folder-structure";
import { ProjectApi } from "@/components/projects/project-api";
import { ProjectFlows } from "@/components/projects/project-flows";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { ProjectChallenges } from "@/components/projects/project-challenges";
import { ProjectRetro } from "@/components/projects/project-retro";
import { ProjectMore } from "@/components/projects/project-more";

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <ProjectHero project={project} />
      <ProjectOverview project={project} />
      <ProjectFeatures project={project} />
      <ProjectArchitecture project={project} />
      <ProjectDatabase project={project} />
      <ProjectFolderStructure project={project} />
      <ProjectApi project={project} />
      <ProjectFlows project={project} />
      <ProjectGallery project={project} />
      <ProjectChallenges project={project} />
      <ProjectRetro project={project} />
      <ProjectMore currentSlug={project.slug} />
    </>
  );
}
