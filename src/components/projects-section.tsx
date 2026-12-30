"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { EDITORIAL_EASE, Reveal, SectionHeader } from "@/components/motion-primitives";

interface ProjectsSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ projects, onSelectProject }: ProjectsSectionProps) {
  const reduced = useReducedMotion();

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36"
    >
      <SectionHeader index="01" label="Selected Work" />

      <div className="mb-16 grid grid-cols-1 gap-8 md:mb-24 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <h2
            id="work-heading"
            className="font-serif text-[clamp(2.8rem,6vw,5.25rem)] font-normal leading-[0.96] tracking-[-0.025em] text-ink"
          >
            Engineered for clarity, latency, and proof.
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-4">
          <p className="max-w-sm text-[15px] leading-relaxed text-ink-secondary lg:ml-auto">
            Four prioritized systems spanning hybrid retrieval AI, full-stack ML ranking, backend
            ticketing APIs, and OpenEnv. Select any plate to inspect the full case study.
          </p>
        </Reveal>
      </div>

      <div className="space-y-24 md:space-y-32">
        {projects.map((project, idx) => {
          const reversed = idx % 2 === 1;

          return (
            <article
              key={project.id}
              className="group grid grid-cols-1 gap-8 border-t border-hairline pt-10 lg:grid-cols-12 lg:gap-12 lg:pt-14"
            >
              {/* Visual plate */}
              <div
                className={`lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="block w-full overflow-hidden border border-hairline bg-paper-soft text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
                  aria-label={`Open case study for ${project.title}`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <motion.img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      whileHover={reduced ? undefined : { scale: 1.028 }}
                      transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </button>
              </div>

              {/* Editorial details */}
              <div
                className={`flex flex-col justify-between gap-8 lg:col-span-5 ${
                  reversed ? "lg:order-1 lg:pr-4" : "lg:order-2 lg:pl-4"
                }`}
              >
                <Reveal delay={0.08} className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                    <span className="tabular-nums text-ink">{project.index}</span>
                    <span>{project.period || project.category}</span>
                  </div>

                  <div className="space-y-2.5">
                    <h3 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] font-normal leading-[1] tracking-[-0.02em] text-ink">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="text-left transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="font-serif text-lg italic text-ink-secondary">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-[15px] leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>

                  {/* Outcomes ledger */}
                  <div className="grid grid-cols-2 gap-4 border-y border-hairline py-4 sm:grid-cols-3">
                    {project.outcomes.slice(0, 3).map((outcome) => (
                      <div key={outcome.label}>
                        <p className="font-serif text-2xl leading-none tabular-nums text-ink">
                          {outcome.value}
                        </p>
                        <p className="mt-1.5 font-mono text-[10px] leading-snug text-ink-muted">
                          {outcome.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={0.14} className="space-y-5">
                  <p className="font-mono text-[11px] leading-relaxed text-ink-muted">
                    {project.stack.slice(0, 7).join("  ·  ")}
                    {project.stack.length > 7 ? `  ·  +${project.stack.length - 7} more` : ""}
                  </p>

                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="editorial-link font-mono text-[11px] uppercase tracking-[0.16em] text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
                    >
                      Read Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-ink"
                    >
                      GitHub
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>

                    {project.links.liveDemo ? (
                      <a
                        href={project.links.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-ink"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}

                    {project.links.ci ? (
                      <a
                        href={project.links.ci}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-link font-mono text-[11px] uppercase tracking-[0.14em] text-ink-secondary transition-colors hover:text-ink"
                      >
                        CI Run
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
