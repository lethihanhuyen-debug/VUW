import { Trophy } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { achievements } from "@/data/site";

export function Achievements() {
  return (
    <Section id="achievements">
      <Container>
        <SectionHeading eyebrow="Achievements" title="Recognition along the way" />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {achievements.map((achievement) => (
            <Reveal key={achievement.title}>
              <Card className="relative flex h-full flex-col gap-4 overflow-hidden p-7">
                <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-accent/10 blur-2xl" />
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-2 text-accent-foreground">
                  <Trophy className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold">{achievement.title}</h3>
                  <p className="mt-1 font-medium text-accent">{achievement.issuer}</p>
                  <p className="mt-1 text-sm text-muted">{achievement.organization}</p>
                </div>
                <p className="text-sm text-muted">{achievement.description}</p>
                <span className="mt-auto w-fit rounded-full border border-border/80 px-3 py-1 text-xs text-muted">
                  {achievement.year}
                </span>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
