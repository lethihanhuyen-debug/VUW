import { BookOpen, Rocket } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import type { Project } from "@/types";

export function ProjectRetro({ project }: { project: Project }) {
  return (
    <Section className="pt-0">
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full p-7">
              <div className="mb-5 inline-flex items-center gap-2 font-display text-lg font-semibold">
                <BookOpen className="h-5 w-5 text-accent" /> Lessons Learned
              </div>
              <ul className="flex flex-col gap-3">
                {project.lessonsLearned.map((lesson) => (
                  <li key={lesson} className="flex items-start gap-2.5 text-sm text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {lesson}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>

          <Reveal delay={0.08}>
            <Card className="h-full p-7">
              <div className="mb-5 inline-flex items-center gap-2 font-display text-lg font-semibold">
                <Rocket className="h-5 w-5 text-accent" /> Future Improvements
              </div>
              <ul className="flex flex-col gap-3">
                {project.futureImprovements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
