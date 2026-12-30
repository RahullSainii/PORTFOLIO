"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { EDITORIAL_EASE } from "@/components/motion-primitives";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const reduced = useReducedMotion();
  const closeRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={reduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
            aria-hidden="true"
          />

          <motion.article
            initial={reduced ? { opacity: 1 } : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: reduced ? 0 : 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-hairline bg-paper text-ink shadow-2xl"
          >
            {/* Top sticky rail */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-hairline bg-paper/92 px-6 py-4 backdrop-blur-md md:px-10">
              <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                <span className="tabular-nums text-ink">Case Study {project.index}</span>
                <span className="text-hairline">/</span>
                <span>{project.category}</span>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center border border-hairline bg-paper text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Close case study"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 space-y-10 px-6 py-8 md:px-10 md:py-12">
              <header className="space-y-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  {project.period ? <span>{project.period}</span> : null}
                  {project.badgeNote ? <span>{project.badgeNote}</span> : null}
                </div>
                <h2
                  id="case-study-title"
                  className="font-serif text-[clamp(2.6rem,5vw,4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-ink"
                >
                  {project.title}
                </h2>
                <p className="text-base leading-relaxed text-ink-secondary md:text-lg">
                  {project.subtitle}
                </p>
              </header>

              <div className="overflow-hidden border border-hairline bg-paper-soft">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {/* Outcomes */}
              <div className="grid grid-cols-2 gap-6 border-y border-hairline py-6 sm:grid-cols-3">
                {project.outcomes.map((outcome) => (
                  <div key={outcome.label}>
                    <p className="font-serif text-3xl leading-none tabular-nums text-ink md:text-4xl">
                      {outcome.value}
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                      {outcome.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Problem */}
              <section className="space-y-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  01 · Problem
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-secondary">{project.problem}</p>
              </section>

              {/* Engineering Decisions */}
              <section className="space-y-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  02 · Engineering Decisions
                </h3>
                <ul className="space-y-3">
                  {project.engineeringDecisions.map((decision, idx) => (
                    <li
                      key={decision}
                      className="flex gap-4 border-b border-hairline/70 pb-3 text-[15px] leading-relaxed text-ink-secondary last:border-b-0"
                    >
                      <span className="mt-1 shrink-0 font-mono text-[10px] tabular-nums text-ink-muted">
                        0{idx + 1}
                      </span>
                      <span>{decision}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Architecture */}
              <section className="space-y-4">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  03 · Architecture
                </h3>
                <ArchitectureDiagram
                  stages={project.architectureStages}
                  summary={project.architectureSummary}
                />
              </section>

              {/* Technology Stack */}
              <section className="space-y-3">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                  04 · Technology Stack
                </h3>
                <p className="font-mono text-xs leading-loose text-ink">
                  {project.stack.join("  ·  ")}
                </p>
              </section>

              {/* Links */}
              <section className="flex flex-wrap items-center gap-4 border-t border-hairline pt-6">
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-medium text-paper transition-opacity hover:opacity-85"
                >
                  Source Repository
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {project.links.liveDemo ? (
                  <a
                    href={project.links.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    Live Deployment
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {project.links.ci ? (
                  <a
                    href={project.links.ci}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-hairline px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-ink"
                  >
                    GitHub Actions CI
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </section>
            </div>
          </motion.article>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
