import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass rounded-2xl transition-all duration-300 hover:border-accent/40 hover:shadow-[0_0_0_1px_rgba(0,0,0,0)]",
        className
      )}
      {...props}
    />
  );
}
