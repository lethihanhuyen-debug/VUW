import type { Metadata } from "next";
import { Radar, Network } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { RadarChart } from "@/components/tech/radar-chart";
import { RelationshipGraph } from "@/components/tech/relationship-graph";
import { TechExplorer } from "@/components/tech/tech-explorer";
import { getCategoryAverages, techStack } from "@/data/tech";

export const metadata: Metadata = {
  title: "Tech Stack",
  description: "An interactive showcase of every technology from my CV — grouped by category, with skill levels, project mapping, and a technology relationship graph.",
};

export default function TechStackPage() {
  const radarData = getCategoryAverages();

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-16">
        <div className="pointer-events-none absolute inset-0 -z-10 glow-surface" />
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <Container className="flex flex-col items-center gap-4 text-center">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-accent">
            Technology Showcase
          </span>
          <h1 className="font-display max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
            My <span className="text-gradient">Tech Stack</span>
          </h1>
          <p className="max-w-2xl text-base text-muted sm:text-lg">
            Every technology from my CV, grouped by category, with skill levels, the projects
            they power, and how they connect to each other — {techStack.length} technologies in total.
          </p>
        </Container>
      </section>

      <Section className="pt-0">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <Card className="flex h-full flex-col items-center gap-4 p-7">
                <div className="inline-flex items-center gap-2 self-start font-display text-base font-semibold">
                  <Radar className="h-4.5 w-4.5 text-accent" /> Skill Radar
                </div>
                <RadarChart data={radarData} />
              </Card>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-3">
              <Card className="h-full p-7">
                <div className="mb-2 inline-flex items-center gap-2 font-display text-base font-semibold">
                  <Network className="h-4.5 w-4.5 text-accent" /> Technology Relationship Graph
                </div>
                <p className="mb-6 text-sm text-muted">
                  Hover or tap a node to see how it connects to other technologies I use together.
                </p>
                <RelationshipGraph />
              </Card>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section className="pt-0">
        <Container>
          <SectionHeading
            eyebrow="Browse"
            title="All technologies"
            description="Search or filter by category to explore each technology in detail."
          />
          <div className="mt-8">
            <TechExplorer />
          </div>
        </Container>
      </Section>
    </>
  );
}
