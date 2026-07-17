import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "accent" | "outline";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        variant === "default" && "glass text-foreground/80",
        variant === "accent" &&
          "border border-accent/30 bg-accent/10 text-accent",
        variant === "outline" && "border border-border text-muted",
        className
      )}
      {...props}
    />
  );
}
