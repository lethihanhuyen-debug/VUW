import { FolderTree } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { PlaceholderVisual } from "@/components/ui/placeholder-visual";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

function renderTree(nodes: Project["folderStructure"]["tree"], depth = 0) {
  return (
    <ul className={cn("flex flex-col gap-1", depth > 0 && "ml-4 border-l border-border/70 pl-4")}>
      {nodes.map((node) => (
        <li key={node.name}>
          <div className="flex items-center gap-2 font-mono text-xs text-muted">
            <span>{node.type === "folder" ? "📁" : "📄"}</span>
            <span className="text-foreground/80">{node.name}</span>
            {node.description ? <span className="text-muted">— {node.description}</span> : null}
          </div>
          {node.children ? renderTree(node.children, depth + 1) : null}
        </li>
      ))}
    </ul>
  );
}

export function ProjectFolderStructure({ project }: { project: Project }) {
  const { folderStructure } = project;

  return (
    <Section className="pt-0">
      <Container>
        <SectionHeading eyebrow="Codebase" title="Folder Structure" />
        <Reveal className="mt-8">
          {folderStructure.available && folderStructure.tree.length > 0 ? (
            <Card className="p-6">{renderTree(folderStructure.tree)}</Card>
          ) : (
            <PlaceholderVisual
              icon={FolderTree}
              label="Folder structure diagram coming soon"
              hint="A visual breakdown of the project's directory layout will be added here"
              aspect="aspect-[3/1]"
            />
          )}
        </Reveal>
      </Container>
    </Section>
  );
}
