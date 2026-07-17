"use client";

import { useMemo, useState } from "react";
import { techStack, getTechById } from "@/data/tech";
import { cn } from "@/lib/utils";

const SIZE = 640;
const CENTER = SIZE / 2;
const RADIUS = SIZE / 2 - 88;

// Rounded to avoid the last-decimal float drift between server and client
// Math.cos/sin, which otherwise trips a hydration text mismatch.
function round(n: number) {
  return Math.round(n * 100) / 100;
}

function point(index: number, total: number) {
  const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
  return {
    x: round(CENTER + RADIUS * Math.cos(angle)),
    y: round(CENTER + RADIUS * Math.sin(angle)),
    angle,
  };
}

export function RelationshipGraph() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const total = techStack.length;

  const positions = useMemo(() => {
    const map = new Map<string, { x: number; y: number; angle: number }>();
    techStack.forEach((tech, i) => map.set(tech.id, point(i, total)));
    return map;
  }, [total]);

  const edges = useMemo(() => {
    const seen = new Set<string>();
    const list: { from: string; to: string }[] = [];
    techStack.forEach((tech) => {
      tech.relatedIds.forEach((relatedId) => {
        if (!positions.has(relatedId)) return;
        const key = [tech.id, relatedId].sort().join("::");
        if (seen.has(key)) return;
        seen.add(key);
        list.push({ from: tech.id, to: relatedId });
      });
    });
    return list;
  }, [positions]);

  const activeTech = activeId ? getTechById(activeId) : null;
  const connectedIds = useMemo(() => {
    if (!activeId) return new Set<string>();
    const set = new Set<string>();
    edges.forEach((edge) => {
      if (edge.from === activeId) set.add(edge.to);
      if (edge.to === activeId) set.add(edge.from);
    });
    return set;
  }, [activeId, edges]);

  return (
    <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="mx-auto w-full max-w-xl">
          {edges.map((edge, i) => {
            const from = positions.get(edge.from)!;
            const to = positions.get(edge.to)!;
            const isActive = activeId && (edge.from === activeId || edge.to === activeId);
            const isDimmed = activeId && !isActive;
            return (
              <line
                key={i}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={isActive ? "var(--color-accent)" : "currentColor"}
                className={isActive ? "" : "text-border"}
                strokeWidth={isActive ? 1.75 : 1}
                opacity={isDimmed ? 0.12 : isActive ? 0.9 : 0.5}
              />
            );
          })}

          {techStack.map((tech) => {
            const pos = positions.get(tech.id)!;
            const isActive = activeId === tech.id;
            const isConnected = connectedIds.has(tech.id);
            const isDimmed = activeId && !isActive && !isConnected;
            const labelAnchor = Math.cos(pos.angle) > 0.15 ? "start" : Math.cos(pos.angle) < -0.15 ? "end" : "middle";

            return (
              <g
                key={tech.id}
                className="cursor-pointer"
                onMouseEnter={() => setActiveId(tech.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={() => setActiveId((current) => (current === tech.id ? null : tech.id))}
                opacity={isDimmed ? 0.25 : 1}
              >
                <circle
                  cx={pos.x}
                  cy={pos.y}
                  r={isActive ? 7 : isConnected ? 6 : 4.5}
                  fill={isActive || isConnected ? "var(--color-accent)" : "var(--color-accent-2)"}
                />
                <text
                  x={round(pos.x + Math.cos(pos.angle) * 14)}
                  y={round(pos.y + Math.sin(pos.angle) * 14)}
                  textAnchor={labelAnchor}
                  dominantBaseline="middle"
                  className={cn(
                    "fill-muted text-[9px] transition-colors",
                    (isActive || isConnected) && "fill-foreground font-medium"
                  )}
                >
                  {tech.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lg:col-span-2">
        <div className="glass rounded-2xl p-6 min-h-[180px]">
          {activeTech ? (
            <div className="flex flex-col gap-2">
              <span className="w-fit rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                {activeTech.category}
              </span>
              <h3 className="font-display text-lg font-semibold">{activeTech.name}</h3>
              <p className="text-sm text-muted">{activeTech.description}</p>
              <p className="mt-1 text-xs text-muted">
                Connected to{" "}
                <span className="font-medium text-foreground/80">{connectedIds.size}</span>{" "}
                related {connectedIds.size === 1 ? "technology" : "technologies"}
              </p>
            </div>
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
              <p className="text-sm font-medium text-foreground/80">Hover or tap a node</p>
              <p className="text-xs text-muted">
                Explore how {techStack.length} technologies from my stack connect to each other.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
