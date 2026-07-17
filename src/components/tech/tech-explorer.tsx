"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { techStack, techCategories } from "@/data/tech";
import { TechCard } from "@/components/tech/tech-card";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

export function TechExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    return techStack.filter((tech) => {
      const matchesCategory = category === "All" || tech.category === category;
      const matchesQuery = tech.name.toLowerCase().includes(query.trim().toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search technologies…"
            className="glass w-full rounded-full py-2.5 pl-10 pr-4 text-sm outline-none transition-colors focus:border-accent/50"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <SlidersHorizontal className="hidden h-4 w-4 shrink-0 text-muted sm:block" />
          {["All", ...techCategories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                category === cat
                  ? "border-accent/40 bg-accent/10 text-accent"
                  : "border-border/80 text-muted hover:text-accent hover:border-accent/40"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length > 0 ? (
        <RevealGroup className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.04}>
          {filtered.map((tech) => (
            <RevealItem key={tech.id}>
              <TechCard tech={tech} />
            </RevealItem>
          ))}
        </RevealGroup>
      ) : (
        <div className="mt-16 flex flex-col items-center gap-2 text-center">
          <p className="font-medium text-foreground/80">No technologies match your search</p>
          <p className="text-sm text-muted">Try a different keyword or category.</p>
        </div>
      )}
    </div>
  );
}
