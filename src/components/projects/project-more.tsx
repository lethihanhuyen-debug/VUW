import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/projects/project-card";
import { projects } from "@/data/projects";

export function ProjectMore({ currentSlug }: { currentSlug: string }) {
  const others = projects.filter((p) => p.slug !== currentSlug);
  if (others.length === 0) return null;

  return (
    <Section className="pt-0">
      <Container>
        <SectionHeading eyebrow="Keep Exploring" title="More Projects" />
        <RevealGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {others.map((project) => (
            <RevealItem key={project.slug}>
              <ProjectCard project={project} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
