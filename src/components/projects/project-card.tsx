import Link from "next/link";
import { ArrowUpRight, Calendar, LayoutGrid } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PlaceholderVisual } from "@/components/ui/placeholder-visual";
import { ButtonLink } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="group flex h-full flex-col overflow-hidden p-0">
      <Link href={`/projects/${project.slug}`} className="block">
        <PlaceholderVisual
          icon={LayoutGrid}
          label={`${project.title} preview`}
          hint="Screenshot coming soon"
          className="rounded-none border-0 border-b border-border/70 transition-transform duration-500 group-hover:scale-[1.01]"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center justify-between gap-2 text-xs text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" /> {project.period}
          </span>
          <Badge variant="accent">{project.category}</Badge>
        </div>

        <div>
          <Link href={`/projects/${project.slug}`}>
            <h3 className="font-display text-lg font-semibold transition-colors group-hover:text-accent">
              {project.title}
            </h3>
          </Link>
          <p className="mt-1.5 text-sm text-muted">{project.tagline}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.techBadges.slice(0, 4).map((badge) => (
            <Badge key={badge} variant="outline">
              {badge}
            </Badge>
          ))}
          {project.techBadges.length > 4 ? (
            <Badge variant="outline">+{project.techBadges.length - 4}</Badge>
          ) : null}
        </div>

        <div className="mt-auto flex items-center gap-3 pt-2">
          <ButtonLink href={`/projects/${project.slug}`} size="sm" className="flex-1">
            View Details <ArrowUpRight className="h-3.5 w-3.5" />
          </ButtonLink>
          {project.repoUrl ? (
            <ButtonLink href={project.repoUrl} variant="outline" size="sm" aria-label="View GitHub repository">
              <GithubIcon className="h-4 w-4" />
            </ButtonLink>
          ) : null}
        </div>
      </div>
    </Card>
  );
}
