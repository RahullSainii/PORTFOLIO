"use client";

import * as React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  y?: number;
}

export function Reveal({ children, delay = 0, y = 20, className, ...props }: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: reduced ? 0 : 0.72, delay, ease: EDITORIAL_EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface SectionRuleProps {
  label: string;
  index?: string;
  className?: string;
}

export function SectionHeader({ label, index, className = "" }: SectionRuleProps) {
  const reduced = useReducedMotion();

  return (
    <div className={`mb-10 md:mb-14 ${className}`}>
      <div className="mb-4 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
        <span className="flex items-center gap-3">
          {index ? <span className="tabular-nums text-ink">{index}</span> : null}
          {index ? <span className="inline-block h-px w-6 bg-hairline" aria-hidden="true" /> : null}
          <span>{label}</span>
        </span>
      </div>
      <motion.div
        initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: reduced ? 0 : 0.9, ease: EDITORIAL_EASE }}
        className="h-px w-full origin-left bg-hairline"
        aria-hidden="true"
      />
    </div>
  );
}
