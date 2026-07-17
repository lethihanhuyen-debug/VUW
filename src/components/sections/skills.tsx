import { ArrowUpRight, Code2, Database, Server, Layers, Wrench, MonitorSmartphone } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { techStack, techCategories } from "@/data/tech";
import type { TechCategory } from "@/types";

const categoryIcons: Record<TechCategory, typeof Code2> = {
  "Programming Languages": Code2,
  Frontend: MonitorSmartphone,
  Backend: Server,
  Database: Database,
  "Software Engineering": Layers,
  Tools: Wrench,
};

export function Skills() {
  return (
    <Section id="skills">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Skills"
            title="What I work with"
            description="A snapshot of my core technical skills, grouped the same way they appear on my CV."
          />
          <ButtonLink href="/tech-stack" variant="outline" size="sm" className="shrink-0">
            Explore Full Tech Stack <ArrowUpRight className="h-4 w-4" />
          </ButtonLink>
        </div>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {techCategories.map((category) => {
            const items = techStack.filter((t) => t.category === category);
            const Icon = categoryIcons[category as TechCategory];
            return (
              <RevealItem key={category}>
                <Card className="flex h-full flex-col gap-4 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold">{category}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <Badge key={item.id}>{item.name}</Badge>
                    ))}
                  </div>
                </Card>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal delay={0.15} className="mt-6">
          <p className="text-center text-sm text-muted">
            Want the deep dive — skill levels, project mapping, and a technology relationship graph?
            {" "}
            <ButtonLink href="/tech-stack" variant="ghost" size="sm" className="px-1.5">
              Open the interactive Tech Stack page →
            </ButtonLink>
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
