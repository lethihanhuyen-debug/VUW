import { CheckCircle2, Lightbulb, FileText } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import type { Project } from "@/types";

export function ProjectOverview({ project }: { project: Project }) {
  return (
    <Section className="pt-0">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <Card className="flex h-full flex-col gap-3 p-7">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                <FileText className="h-4 w-4" /> Project Overview
              </div>
              <p className="text-sm leading-relaxed text-muted sm:text-base">{project.overview}</p>
            </Card>
          </Reveal>

          <Reveal delay={0.05}>
            <Card className="flex h-full flex-col gap-3 p-7">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                <Lightbulb className="h-4 w-4" /> Problem Statement
              </div>
              <p className="text-sm leading-relaxed text-muted">{project.problemStatement}</p>
            </Card>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-6">
          <Card className="p-7">
            <div className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-accent">
              <CheckCircle2 className="h-4 w-4" /> Objectives
            </div>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.objectives.map((objective) => (
                <li key={objective} className="flex items-start gap-2.5 text-sm text-muted">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {objective}
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}
