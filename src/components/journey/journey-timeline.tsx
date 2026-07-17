"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, GraduationCap, Code2, Rocket, Trophy, Flag, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { timeline } from "@/data/timeline";
import { getTechById } from "@/data/tech";
import { getProjectBySlug } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const yearIcons: Record<string, LucideIcon> = {
  "2022": GraduationCap,
  "2023": Code2,
  "2024": Rocket,
  "2025": Trophy,
  "2026": Flag,
};

export function JourneyTimeline() {
  const [openYear, setOpenYear] = useState<string | null>(timeline[timeline.length - 1]?.year ?? null);

  return (
    <div className="relative">
      <div className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-accent via-accent-2 to-accent-3 sm:left-8" />

      <div className="flex flex-col gap-8">
        {timeline.map((entry, index) => {
          const Icon = yearIcons[entry.year] ?? Code2;
          const isOpen = openYear === entry.year;
          const technologies = entry.technologies.map((id) => getTechById(id)).filter(Boolean);
          const relatedProjects = entry.projectSlugs.map((slug) => getProjectBySlug(slug)).filter(Boolean);

          return (
            <motion.div
              key={entry.year}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="relative pl-16 sm:pl-20"
            >
              <div className="glass absolute left-0 flex h-12 w-12 items-center justify-center rounded-2xl text-accent sm:h-16 sm:w-16">
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>

              <div className="glass overflow-hidden rounded-2xl">
                <button
                  type="button"
                  onClick={() => setOpenYear(isOpen ? null : entry.year)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <div>
                    <span className="font-display text-xl font-bold text-gradient sm:text-2xl">
                      {entry.year}
                    </span>
                    <h3 className="mt-0.5 font-display text-base font-semibold sm:text-lg">
                      {entry.title}
                    </h3>
                  </div>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-muted transition-transform duration-300",
                      isOpen && "rotate-180 text-accent"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-5 border-t border-border/70 px-5 py-5 sm:px-6">
                        <p className="text-sm text-muted">{entry.summary}</p>

                        <div>
                          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-foreground/70">
                            Milestones
                          </p>
                          <ul className="flex flex-col gap-2">
                            {entry.milestones.map((milestone) => (
                              <li key={milestone.label} className="flex items-start gap-2.5 text-sm text-muted">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                                {milestone.label}
                              </li>
                            ))}
                          </ul>
                        </div>

                        {technologies.length > 0 ? (
                          <div>
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-foreground/70">
                              Technology Evolution
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {technologies.map((tech) => (
                                <Badge key={tech!.id}>{tech!.name}</Badge>
                              ))}
                            </div>
                          </div>
                        ) : null}

                        {relatedProjects.length > 0 ? (
                          <div>
                            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-foreground/70">
                              Project Milestones
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {relatedProjects.map((project) => (
                                <Link key={project!.slug} href={`/projects/${project!.slug}`}>
                                  <Badge variant="accent" className="transition-transform hover:-translate-y-0.5">
                                    {project!.title}
                                  </Badge>
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
