"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MoveHorizontal } from "lucide-react";
import EdgeBlurMarqueeHero from "@/components/ui/edge-blur-marquee-hero";
import { portfolioData } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/components/motion-primitives";

export function HeroSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="top"
      aria-label="Hero showcase"
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden border-b border-hairline bg-paper"
    >
      <EdgeBlurMarqueeHero
        rowImages={portfolioData.marqueeRows}
        rows={3}
        directions={["ltr", "rtl", "ltr"]}
        repeatRows={false}
        speed={30}
        draggable={true}
        dragMode="row"
        hoverPause={false}
        cardWidth={340}
        cardHeight={255}
        phoneCardWidth={184}
        phoneCardHeight={138}
        cardGap={26}
        rowGap={26}
        radius={16}
        sharp={48}
        curve={84}
        depth={66}
        blur={18}
        stretch={134}
        smear={52}
        rainbow={68}
        wobble={16}
        sideFade={5}
        edgeFade={7}
        backdrop={true}
        backdropShape="oval"
        backdropWidth={62}
        backdropHeight={74}
        backdropSoftness={24}
        backdropOpacity={96}
        backdropBlur={16}
        contentWidth={700}
        background="#F6F5F0"
        backdropColor="#F6F5F0"
        headline={portfolioData.profile.headline}
      >
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduced ? 0 : 0.85, ease: EDITORIAL_EASE }}
          className="flex flex-col items-center px-2 py-4 text-center"
        >
          <p className="mb-4 rounded-full bg-paper/80 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-secondary backdrop-blur-sm sm:bg-transparent sm:text-[11px] sm:text-ink-muted sm:backdrop-blur-none">
            Patiala, India · {portfolioData.profile.universityShort}
          </p>

          <h1 className="font-serif text-[clamp(3.3rem,8vw,6.75rem)] font-normal leading-[0.94] tracking-[-0.025em] text-ink">
            {portfolioData.profile.headline}
          </h1>

          <p className="mt-5 max-w-[34rem] font-serif text-[clamp(1.35rem,2.6vw,2rem)] italic leading-[1.22] text-ink/90">
            {portfolioData.profile.heroTagline}
          </p>

          <p className="mt-4 max-w-[32rem] text-[13px] font-normal tracking-[0.01em] text-ink-secondary sm:text-[14px]">
            {portfolioData.profile.heroRoleLine}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13px] font-medium tracking-[0.01em] text-paper transition-transform duration-300 hover:-translate-y-0.5 hover:bg-ink/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              Explore My Work
              <ArrowDownRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <Link
              href="/resume"
              className="group inline-flex items-center gap-2 rounded-full border border-ink/25 bg-paper/90 px-6 py-3 text-[13px] font-medium tracking-[0.01em] text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              View Résumé
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-paper/90 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-secondary backdrop-blur-sm">
            <MoveHorizontal className="h-3 w-3" aria-hidden="true" />
            Drag any row · Arrow keys to glide
          </p>
        </motion.div>
      </EdgeBlurMarqueeHero>

      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 hidden items-center justify-between px-10 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted md:flex">
        <span>Selected Systems &amp; AI Engineering</span>
        <span>Scroll to inspect ↓</span>
      </div>
    </section>
  );
}
