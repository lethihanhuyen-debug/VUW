"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="glass flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition-colors hover:text-accent hover:border-accent/50 cursor-pointer"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
