import { Braces } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

const methodStyles: Record<string, string> = {
  GET: "text-accent-2 bg-accent-2/10",
  POST: "text-emerald-500 bg-emerald-500/10",
  PUT: "text-amber-500 bg-amber-500/10",
  PATCH: "text-amber-500 bg-amber-500/10",
  DELETE: "text-rose-500 bg-rose-500/10",
};

export function ProjectApi({ project }: { project: Project }) {
  const { apiArchitecture } = project;

  return (
    <Section className="pt-0">
      <Container>
        <SectionHeading
          eyebrow="API"
          title="API Architecture"
          description={apiArchitecture.description}
        />

        {apiArchitecture.groups.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {apiArchitecture.groups.map((group, i) => (
              <Reveal key={group.resource} delay={i * 0.05}>
                <Card className="flex h-full flex-col gap-3 p-6">
                  <div className="inline-flex items-center gap-2 font-display text-sm font-semibold">
                    <Braces className="h-4 w-4 text-accent" /> {group.resource}
                  </div>
                  <p className="text-xs text-muted">{group.description}</p>
                  <div className="mt-1 flex flex-col gap-2">
                    {group.endpoints.map((endpoint) => (
                      <div
                        key={`${endpoint.method}-${endpoint.path}`}
                        className="flex items-center gap-3 rounded-lg border border-border/70 px-3 py-2 font-mono text-xs"
                      >
                        <span
                          className={cn(
                            "rounded px-1.5 py-0.5 font-sans font-semibold",
                            methodStyles[endpoint.method]
                          )}
                        >
                          {endpoint.method}
                        </span>
                        <span className="text-foreground/80">{endpoint.path}</span>
                        <span className="ml-auto truncate text-muted">{endpoint.description}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
