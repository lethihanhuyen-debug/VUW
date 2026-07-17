import { GraduationCap, Layers, Sparkles, Target } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Card } from "@/components/ui/card";
import { PlaceholderVisual } from "@/components/ui/placeholder-visual";
import { siteInfo, education } from "@/data/site";
import { User } from "lucide-react";

const pillars = [
  {
    icon: Layers,
    title: "Full-Stack Thinking",
    description:
      "Comfortable across the stack: Angular and vanilla front ends, Node.js/Express and Flask APIs, and MySQL data design.",
  },
  {
    icon: Target,
    title: "Engineering Fundamentals",
    description:
      "Grounded in OOP, MVC architecture, and the SDLC, with a focus on writing code that is structured and maintainable.",
  },
  {
    icon: Sparkles,
    title: "Curious About AI",
    description:
      "Explored LLM workflows, prompt engineering, and semantic search while building a Flask + LangChain + Pinecone chatbot.",
  },
  {
    icon: GraduationCap,
    title: "Always Learning",
    description:
      "From programming fundamentals in 2022 to shipping full-stack and AI projects by 2025, learning by building has been the constant.",
  },
];

export function About() {
  const edu = education[0];

  return (
    <Section id="about">
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="Who I am"
          description="A quick look at my background, how I approach software, and what I'm building toward."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-4" y={16}>
            <div className="flex flex-col gap-5">
              <PlaceholderVisual
                icon={User}
                label="Portrait photo placeholder"
                hint="Add a professional headshot here"
                aspect="aspect-[4/5]"
                className="rounded-3xl"
              />
              <Card className="p-5">
                <dl className="flex flex-col gap-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Location</dt>
                    <dd className="text-right font-medium">{siteInfo.location}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Education</dt>
                    <dd className="text-right font-medium">{edu.school}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">GPA</dt>
                    <dd className="text-right font-medium">{edu.gpa}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted">Status</dt>
                    <dd className="text-right font-medium">{siteInfo.availability}</dd>
                  </div>
                </dl>
              </Card>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={0.1} y={16}>
            <div className="flex flex-col gap-6">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {siteInfo.summary}
              </p>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                I&apos;m a {edu.degree} candidate at {edu.school} ({edu.startYear}–{edu.endYear}),
                where coursework in {edu.coursework.slice(0, 3).join(", ")}, and more gave me a solid
                foundation for building real, working software — not just academic exercises. Outside
                of class, I put that foundation to work on three full-stack and front-end projects, from
                a JWT-secured e-commerce platform to an AI chatbot built with LangChain and Pinecone.
              </p>

              <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {pillars.map((pillar) => (
                  <Card key={pillar.title} className="p-5">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <pillar.icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-semibold">{pillar.title}</h3>
                    <p className="mt-1.5 text-sm text-muted">{pillar.description}</p>
                  </Card>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
