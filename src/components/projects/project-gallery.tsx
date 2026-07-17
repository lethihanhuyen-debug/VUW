import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { PlaceholderVisual } from "@/components/ui/placeholder-visual";
import type { Project } from "@/types";

const PLACEHOLDER_COUNT = 4;

export function ProjectGallery({ project }: { project: Project }) {
  const items = project.gallery.length > 0 ? project.gallery : Array.from({ length: PLACEHOLDER_COUNT }, () => null);

  return (
    <Section className="pt-0">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="Screenshots"
          description="Real screenshots will replace these placeholders once they're available."
        />
        <RevealGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {items.map((image, index) =>
            image?.src ? (
              <RevealItem key={image.src}>
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-border/70">
                  <Image src={image.src} alt={image.alt} fill className="object-cover" />
                </div>
              </RevealItem>
            ) : (
              <RevealItem key={index}>
                <PlaceholderVisual
                  icon={ImageIcon}
                  label={`Screenshot ${index + 1}`}
                  hint="Coming soon"
                />
              </RevealItem>
            )
          )}
        </RevealGroup>
      </Container>
    </Section>
  );
}
