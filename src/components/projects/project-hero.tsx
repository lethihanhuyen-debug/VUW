import { Calendar, LayoutGrid, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PlaceholderVisual } from "@/components/ui/placeholder-visual";
import { GithubIcon } from "@/components/ui/brand-icons";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/types";

export function ProjectHero({ project }: { project: Project }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-16">
      <div className="pointer-events-none absolute inset-0 -z-10 glow-surface" />
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <Container>
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
            <Badge variant="accent">{project.category}</Badge>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> {project.period}
            </span>
          </div>
          <h1 className="font-display max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base text-muted sm:text-lg">{project.tagline}</p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techBadges.map((badge) => (
            <Badge key={badge}>{badge}</Badge>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {project.repoUrl ? (
            <ButtonLink href={project.repoUrl} variant="outline">
              <GithubIcon className="h-4 w-4" /> GitHub Repository
            </ButtonLink>
          ) : (
            <span className="glass inline-flex cursor-not-allowed items-center gap-2 rounded-full px-6 py-2.5 text-sm text-muted opacity-70">
              <GithubIcon className="h-4 w-4" /> Repository coming soon
            </span>
          )}
          {project.liveUrl ? (
            <ButtonLink href={project.liveUrl}>
              <ExternalLink className="h-4 w-4" /> Live Demo
            </ButtonLink>
          ) : null}
        </div>

        <div className="mt-12">
          <PlaceholderVisual
            icon={LayoutGrid}
            label={`${project.title} — hero banner`}
            hint="Add a full-width screenshot or mockup here"
            aspect="aspect-[21/9]"
            className="rounded-3xl"
          />
        </div>
      </Container>
    </section>
  );
}
