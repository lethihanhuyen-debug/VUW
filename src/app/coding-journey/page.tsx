import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { JourneyStats } from "@/components/journey/journey-stats";
import { JourneyTimeline } from "@/components/journey/journey-timeline";

export const metadata: Metadata = {
  title: "Coding Journey",
  description: "An interactive timeline of my learning journey as a Software Engineering student, from programming fundamentals to full-stack and AI projects.",
};

export default function CodingJourneyPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-16">
        <div className="pointer-events-none absolute inset-0 -z-10 glow-surface" />
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <Container className="flex flex-col items-center gap-4 text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-accent">
            My Story
          </span>
          <h1 className="font-display max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            Coding <span className="text-gradient">Journey</span>
          </h1>
          <p className="max-w-2xl text-base text-muted sm:text-lg">
            From programming fundamentals in 2022 to full-stack and AI projects by 2025 — here&apos;s
            how my software engineering journey unfolded, year by year.
          </p>
        </Container>
      </section>

      <Section className="pt-0">
        <Container>
          <JourneyStats />
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="Timeline"
            title="Year by year"
            description="Click a year to expand it and see the milestones, technologies, and projects behind it."
          />
          <div className="mt-12">
            <JourneyTimeline />
          </div>
        </Container>
      </Section>
    </>
  );
}
