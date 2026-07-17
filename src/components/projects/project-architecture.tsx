import { Boxes, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import type { Project } from "@/types";

export function ProjectArchitecture({ project }: { project: Project }) {
  const { architecture } = project;

  return (
    <Section className="pt-0">
      <Container>
        <SectionHeading
          eyebrow="Architecture"
          title="System Architecture"
          description={architecture.description}
        />

        <Reveal className="mt-10">
          <div className="flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
            {architecture.layers.map((layer, index) => (
              <div key={layer.name} className="flex items-center gap-4 lg:flex-1">
                <Card className="flex h-full w-full flex-col gap-2 p-6">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Boxes className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-accent">
                    {layer.name}
                  </h3>
                  <p className="text-sm text-muted">{layer.detail}</p>
                </Card>
                {index < architecture.layers.length - 1 ? (
                  <ArrowRight className="hidden h-5 w-5 shrink-0 text-muted lg:block" />
                ) : null}
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
