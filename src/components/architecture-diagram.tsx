"use client";

import * as React from "react";
import { ArrowRight } from "lucide-react";
import type { ProjectArchitectureStage } from "@/data/portfolio";

interface ArchitectureDiagramProps {
  stages: ProjectArchitectureStage[];
  summary: string;
}

export function ArchitectureDiagram({ stages, summary }: ArchitectureDiagramProps) {
  const cols =
    stages.length >= 4
      ? "md:grid-cols-4"
      : stages.length === 3
        ? "md:grid-cols-3"
        : stages.length === 2
          ? "md:grid-cols-2"
          : "md:grid-cols-1";

  return (
    <div className="space-y-4">
      <div className={`grid grid-cols-1 gap-3 ${cols}`}>
        {stages.map((stage, i) => (
          <div
            key={stage.step}
            className="relative flex flex-col justify-between border border-hairline bg-paper-soft p-4"
          >
            <div>
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                <span className="tabular-nums">Stage {stage.step}</span>
                {i < stages.length - 1 ? (
                  <ArrowRight className="hidden h-3 w-3 text-ink-muted md:block" aria-hidden="true" />
                ) : null}
              </div>
              <p className="font-serif text-xl leading-tight text-ink">{stage.title}</p>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-secondary">{stage.detail}</p>
          </div>
        ))}
      </div>
      <p className="text-sm leading-relaxed text-ink-secondary">{summary}</p>
    </div>
  );
}
