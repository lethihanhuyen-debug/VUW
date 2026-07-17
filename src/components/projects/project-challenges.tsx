import { AlertTriangle, CheckCircle } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Accordion, type AccordionItemData } from "@/components/ui/accordion";
import type { Project } from "@/types";

export function ProjectChallenges({ project }: { project: Project }) {
  const items: AccordionItemData[] = project.challenges.map((c, index) => ({
    id: `challenge-${index}`,
    icon: <AlertTriangle className="h-4 w-4 shrink-0 text-accent" />,
    title: c.challenge,
    content: (
      <div className="flex items-start gap-2.5">
        <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
        <span>{c.solution}</span>
      </div>
    ),
  }));

  return (
    <Section className="pt-0">
      <Container>
        <SectionHeading
          eyebrow="Challenges & Solutions"
          title="Challenges faced"
          description="Click a challenge to see how it was solved."
        />
        <Reveal className="mt-8">
          <Accordion items={items} />
        </Reveal>
      </Container>
    </Section>
  );
}
