import { Clock, FolderGit2, Cpu, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { projects } from "@/data/projects";
import { techStack } from "@/data/tech";
import { achievements } from "@/data/site";

const stats = [
  { icon: Clock, label: "Hours Coding", value: "1,000+", note: "estimate" },
  { icon: FolderGit2, label: "Projects Completed", value: `${projects.length}` },
  { icon: Cpu, label: "Technologies Learned", value: `${techStack.length}` },
  { icon: Trophy, label: "Competition Awards", value: `${achievements.length}` },
];

export function JourneyStats() {
  return (
    <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-4" stagger={0.06}>
      {stats.map((stat) => (
        <RevealItem key={stat.label}>
          <Card className="flex h-full flex-col items-center gap-2 p-6 text-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <stat.icon className="h-5 w-5" />
            </div>
            <div className="font-display text-2xl font-semibold text-gradient">{stat.value}</div>
            <div className="text-xs uppercase tracking-wide text-muted">{stat.label}</div>
            {stat.note ? <div className="text-[10px] text-muted/70">({stat.note})</div> : null}
          </Card>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
