import { Sparkles } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import type { Project } from "@/types";

export function ProjectFeatures({ project }: { project: Project }) {
  return (
    <Section className="pt-0">
      <Container>
        <SectionHeading eyebrow="Capabilities" title="Features" />
        <RevealGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {project.features.map((feature) => (
            <RevealItem key={feature.title}>
              <Card className="flex h-full flex-col gap-2.5 p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Sparkles className="h-4.5 w-4.5" />
                </div>
                <h3 className="font-display text-base font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted">{feature.description}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
