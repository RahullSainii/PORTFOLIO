"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { SkillCategory, SkillItem } from "@/data/portfolio";
import { EDITORIAL_EASE, Reveal, SectionHeader } from "@/components/motion-primitives";

interface SkillsSectionProps {
  skills: SkillItem[];
  categories: SkillCategory[];
}

export function SkillsSection({ skills, categories }: SkillsSectionProps) {
  const [active, setActive] = React.useState<SkillCategory>("All");
  const reduced = useReducedMotion();

  const filtered = React.useMemo(
    () => (active === "All" ? skills : skills.filter((s) => s.category === active)),
    [active, skills]
  );

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-hairline"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <SectionHeader index="03" label="Technical Index" />

        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2
              id="skills-heading"
              className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-normal leading-[0.98] tracking-[-0.025em] text-ink"
            >
              Tools chosen for durability.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="max-w-md text-[15px] leading-relaxed text-ink-secondary lg:ml-auto">
              Filter by layer to inspect every technology verified across my coursework,
              internships, and deployed applications—paired with where it was actually used.
            </p>
          </Reveal>
        </div>

        {/* Category underline tabs */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mb-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-hairline"
        >
          {categories.map((cat) => {
            const isSelected = active === cat;
            const count =
              cat === "All" ? skills.length : skills.filter((s) => s.category === cat).length;

            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActive(cat)}
                className={`relative pb-3.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-paper ${
                  isSelected ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                <span>{cat}</span>
                <span className="ml-1.5 text-[10px] tabular-nums opacity-65">{count}</span>
                {isSelected ? (
                  <motion.span
                    layoutId="skill-tab-underline"
                    transition={{ duration: reduced ? 0 : 0.35, ease: EDITORIAL_EASE }}
                    className="absolute inset-x-0 bottom-0 h-[1.5px] bg-ink"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Swiss typographic ledger */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.28, ease: EDITORIAL_EASE }}
            role="tabpanel"
            aria-label={`${active} skills`}
            className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((skill) => (
              <div
                key={skill.name}
                className="group flex flex-col justify-between gap-2 border-b border-hairline py-4 transition-colors hover:border-ink/60"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-[15px] font-medium text-ink transition-transform duration-300 group-hover:translate-x-1">
                    {skill.name}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {skill.category}
                  </span>
                </div>
                <p className="font-mono text-[11px] text-ink-secondary">{skill.context}</p>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
