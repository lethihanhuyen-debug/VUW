import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { getProjectBySlug } from "@/data/projects";
import type { TechItem } from "@/types";

export function TechCard({ tech }: { tech: TechItem }) {
  const projects = tech.projectSlugs.map((slug) => getProjectBySlug(slug)).filter(Boolean);

  return (
    <Card className="group flex h-full flex-col gap-4 p-6 hover:-translate-y-1">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 font-display text-sm font-semibold text-accent transition-transform duration-300 group-hover:scale-110">
            {tech.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h3 className="font-display text-base font-semibold">{tech.name}</h3>
            <span className="text-xs text-muted">{tech.category}</span>
          </div>
        </div>
        <Badge variant="accent" className="shrink-0">
          {tech.level}
        </Badge>
      </div>

      <p className="text-sm text-muted">{tech.description}</p>

      <ProgressBar value={tech.levelScore} className="mt-auto" />

      {projects.length > 0 ? (
        <div className="flex flex-wrap gap-1.5 border-t border-border/70 pt-3">
          {projects.map((project) => (
            <Link key={project!.slug} href={`/projects/${project!.slug}`}>
              <Badge variant="outline" className="transition-colors hover:border-accent/50 hover:text-accent">
                {project!.title}
              </Badge>
            </Link>
          ))}
        </div>
      ) : null}
    </Card>
  );
}
