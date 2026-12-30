"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import type { ExperienceItem } from "@/data/portfolio";
import { EDITORIAL_EASE, Reveal, SectionHeader } from "@/components/motion-primitives";

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  const [expandedId, setExpandedId] = React.useState<string>(items[1]?.id || items[0]?.id || "");
  const reduced = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-hairline bg-paper-soft/55"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <SectionHeader index="02" label="Experience & Leadership" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h2
                  id="experience-heading"
                  className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[0.98] tracking-[-0.025em] text-ink"
                >
                  Internships &amp; campus execution.
                </h2>
                <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-secondary">
                  Production engineering at Bluestock Fintech, structured data analysis at Bold
                  Analytics, and cross-functional student operations with URJA Society.
                </p>
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative border-l border-hairline pl-6 md:pl-10">
              {items.map((item, idx) => {
                const isOpen = expandedId === item.id;

                return (
                  <Reveal
                    key={item.id}
                    delay={idx * 0.06}
                    className="relative border-b border-hairline py-8 first:pt-2 last:border-b-0"
                  >
                    {/* Minimal timeline marker */}
                    <span
                      className={`absolute -left-[29px] top-10 h-2 w-2 rounded-full border transition-colors duration-300 md:-left-[45px] ${
                        isOpen
                          ? "border-ink bg-ink"
                          : "border-ink-muted bg-paper"
                      }`}
                      aria-hidden="true"
                    />

                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                        <span className="flex items-center gap-3">
                          <span className="tabular-nums text-ink">{item.index}</span>
                          <span>{item.type}</span>
                        </span>
                        <span className="tabular-nums">{item.period}</span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-serif text-[clamp(1.75rem,3vw,2.45rem)] font-normal leading-[1.06] text-ink">
                            {item.organization}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-ink-secondary">
                            {item.role}
                            {item.location ? ` · ${item.location}` : ""}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setExpandedId(isOpen ? "" : item.id)}
                          className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-hairline bg-paper text-ink transition-colors hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          aria-expanded={isOpen}
                          aria-controls={`exp-panel-${item.id}`}
                          aria-label={`${isOpen ? "Collapse" : "Expand"} details for ${item.organization}`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      <p className="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>

                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <motion.div
                            id={`exp-panel-${item.id}`}
                            initial={reduced ? { opacity: 1 } : { opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={reduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
                            transition={{ duration: reduced ? 0 : 0.35, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="space-y-5 pt-3">
                              <ul className="space-y-2.5">
                                {item.highlights.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="flex gap-3 text-[14px] leading-relaxed text-ink-secondary"
                                  >
                                    <span
                                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-ink-muted"
                                      aria-hidden="true"
                                    />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>

                              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline/70 pt-4">
                                <p className="font-mono text-[11px] text-ink-muted">
                                  {item.stack.join("  ·  ")}
                                </p>
                                {item.certificateUrl ? (
                                  <a
                                    href={item.certificateUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="editorial-link font-mono text-[10px] uppercase tracking-[0.14em] text-ink"
                                  >
                                    View Certificate
                                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                                  </a>
                                ) : null}
                              </div>
                            </div>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
