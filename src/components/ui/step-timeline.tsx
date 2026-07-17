import { cn } from "@/lib/utils";

export function StepTimeline({ steps, className }: { steps: string[]; className?: string }) {
  return (
    <ol className={cn("relative flex flex-col gap-6 border-l border-border/80 pl-8", className)}>
      {steps.map((step, index) => (
        <li key={index} className="relative">
          <span className="absolute -left-[2.35rem] flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-2 text-xs font-semibold text-accent-foreground">
            {index + 1}
          </span>
          <p className="text-sm text-muted">{step}</p>
        </li>
      ))}
    </ol>
  );
}
