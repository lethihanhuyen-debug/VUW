import { Database, GitCompareArrows } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { PlaceholderVisual } from "@/components/ui/placeholder-visual";
import type { Project } from "@/types";

export function ProjectDatabase({ project }: { project: Project }) {
  const { databaseDesign } = project;
  const hasEntities = databaseDesign.entities.length > 0;

  return (
    <Section className="pt-0">
      <Container>
        <SectionHeading
          eyebrow="Data Layer"
          title="Database Design"
          description={databaseDesign.description}
        />

        {hasEntities ? (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <PlaceholderVisual
                icon={GitCompareArrows}
                label="ER Diagram placeholder"
                hint="An entity-relationship diagram will be added here"
                aspect="aspect-square"
              />
            </Reveal>
            <Reveal delay={0.05} className="lg:col-span-3">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {databaseDesign.entities.map((entity) => (
                  <Card key={entity.name} className="p-5">
                    <div className="mb-2 inline-flex items-center gap-2 font-display text-sm font-semibold">
                      <Database className="h-4 w-4 text-accent" /> {entity.name}
                    </div>
                    <ul className="flex flex-col gap-1 font-mono text-xs text-muted">
                      {entity.fields.map((field) => (
                        <li key={field}>{field}</li>
                      ))}
                    </ul>
                  </Card>
                ))}
              </div>
            </Reveal>
          </div>
        ) : null}
      </Container>
    </Section>
  );
}
