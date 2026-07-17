import { ShieldCheck, Route } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { StepTimeline } from "@/components/ui/step-timeline";
import type { Project } from "@/types";

export function ProjectFlows({ project }: { project: Project }) {
  const { authFlow, userFlow } = project;
  const hasAuth = authFlow.available && authFlow.steps.length > 0;

  return (
    <Section className="pt-0">
      <Container>
        <div className={`grid grid-cols-1 gap-6 ${hasAuth ? "lg:grid-cols-2" : ""}`}>
          {hasAuth ? (
            <Reveal>
              <Card className="p-7">
                <div className="mb-6 inline-flex items-center gap-2 font-display text-lg font-semibold">
                  <ShieldCheck className="h-5 w-5 text-accent" /> Authentication Flow
                </div>
                <StepTimeline steps={authFlow.steps} />
              </Card>
            </Reveal>
          ) : null}

          <Reveal delay={hasAuth ? 0.08 : 0}>
            <Card className="p-7">
              <div className="mb-6 inline-flex items-center gap-2 font-display text-lg font-semibold">
                <Route className="h-5 w-5 text-accent" /> User Flow
              </div>
              <StepTimeline steps={userFlow} />
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
