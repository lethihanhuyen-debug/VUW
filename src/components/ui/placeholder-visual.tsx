import { cn } from "@/lib/utils";
import { ImageIcon, type LucideIcon } from "lucide-react";

interface PlaceholderVisualProps {
  label: string;
  hint?: string;
  icon?: LucideIcon;
  className?: string;
  aspect?: string;
}

export function PlaceholderVisual({
  label,
  hint,
  icon: Icon = ImageIcon,
  className,
  aspect = "aspect-video",
}: PlaceholderVisualProps) {
  return (
    <div
      className={cn(
        "relative flex w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed border-border bg-gradient-to-br from-accent/[0.06] via-transparent to-accent-2/[0.08] text-center",
        aspect,
        className
      )}
    >
      <div className="bg-grid absolute inset-0 opacity-40" />
      <div className="relative flex flex-col items-center gap-2 px-6">
        <div className="glass flex h-12 w-12 items-center justify-center rounded-full text-accent">
          <Icon className="h-5 w-5" />
        </div>
        <p className="text-sm font-medium text-foreground/80">{label}</p>
        {hint ? <p className="max-w-xs text-xs text-muted">{hint}</p> : null}
      </div>
    </div>
  );
}
