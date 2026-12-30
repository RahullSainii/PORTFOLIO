"use client";

import * as React from "react";
import { ArrowUpRight } from "lucide-react";
import type { AchievementItem } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/motion-primitives";

interface AchievementsSectionProps {
  achievements: AchievementItem[];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  const featured = achievements.find((a) => a.featured);
  const rest = achievements.filter((a) => !a.featured);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-t border-hairline bg-paper-soft/55"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <SectionHeader index="04" label="Achievements & Hackathons" />

        {featured ? (
          <Reveal className="mb-16 grid grid-cols-1 gap-8 border-b border-hairline pb-16 lg:grid-cols-12 lg:items-end">
            <div className="space-y-4 lg:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Featured Recognition · Finalist Credential
              </p>
              <h2
                id="achievements-heading"
                className="font-serif text-[clamp(2.4rem,5.5vw,4.75rem)] font-normal leading-[0.98] tracking-[-0.025em] text-ink"
              >
                {featured.title}
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-ink-secondary">
                {featured.detail}
              </p>
              {featured.certificateUrl ? (
                <a
                  href={featured.certificateUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link pt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
                >
                  {featured.certificateLabel || "View Certificate"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <p className="font-serif text-[clamp(4rem,8vw,6.25rem)] leading-[0.88] tracking-[-0.03em] text-ink">
                800
                <span className="font-serif text-[0.42em] italic text-ink-muted"> / 31K+</span>
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                {featured.subtitle}
              </p>
            </div>
          </Reveal>
        ) : null}

        <div className="divide-y divide-hairline">
          {rest.map((item, idx) => (
            <Reveal
              key={item.index}
              delay={idx * 0.05}
              className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <span className="font-mono text-[11px] tabular-nums text-ink-muted md:col-span-1">
                {item.index}
              </span>
              <div className="space-y-1 md:col-span-5">
                <h3 className="font-serif text-2xl leading-tight text-ink md:text-[28px]">
                  {item.title}
                </h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                  {item.subtitle}
                </p>
              </div>
              <p className="text-[14px] leading-relaxed text-ink-secondary md:col-span-4">
                {item.detail}
              </p>
              <div className="md:col-span-2 md:text-right">
                {item.metric ? (
                  <span className="font-serif text-3xl leading-none text-ink">{item.metric}</span>
                ) : null}
                {item.certificateUrl ? (
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink md:ml-auto"
                  >
                    {item.certificateLabel || "Certificate"}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
