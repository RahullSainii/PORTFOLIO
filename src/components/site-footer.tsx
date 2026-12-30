"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/components/motion-primitives";

export function SiteFooter() {
  const reduced = useReducedMotion();
  const [timeText, setTimeText] = React.useState("");

  React.useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeText(`${formatted} IST`);
      } catch {
        setTimeText("IST");
      }
    };
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-20 md:px-10 md:pt-28">
        <div className="grid grid-cols-2 gap-10 border-b border-paper/15 pb-16 md:grid-cols-4">
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/50">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-paper/80">
              <li>
                <a href="#work" className="transition-colors hover:text-paper">
                  Work
                </a>
              </li>
              <li>
                <a href="#experience" className="transition-colors hover:text-paper">
                  Experience
                </a>
              </li>
              <li>
                <a href="#skills" className="transition-colors hover:text-paper">
                  Skills
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-paper">
                  About
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/50">
              Selected Projects
            </p>
            <ul className="space-y-2 text-sm text-paper/80">
              {portfolioData.projects.map((p) => (
                <li key={p.id}>
                  <a
                    href={p.links.liveDemo || p.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-paper"
                  >
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/50">
              Location
            </p>
            <p className="text-sm text-paper/80">{portfolioData.profile.location}</p>
            <p className="font-mono text-[11px] text-paper/55">
              {portfolioData.profile.universityShort} · {timeText || "IST"}
            </p>
          </div>

          <div className="space-y-3 md:text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/50">
              Document
            </p>
            <div className="flex flex-col items-start gap-2 text-sm md:items-end">
              <Link href="/resume" className="text-paper/80 transition-colors hover:text-paper">
                View Résumé (CGPA 7.5)
              </Link>
              <a
                href={`mailto:${portfolioData.links.email}`}
                className="text-paper/80 transition-colors hover:text-paper"
              >
                {portfolioData.links.email}
              </a>
              <div className="flex items-center gap-4 pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-paper/65">
                <a
                  href={portfolioData.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  GitHub
                </a>
                <a
                  href={portfolioData.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  LinkedIn
                </a>
                <a
                  href={portfolioData.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  LeetCode
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Monumental animated wordmark */}
        <div className="overflow-hidden py-10 md:py-14">
          <motion.p
            initial={reduced ? { y: 0, opacity: 1 } : { y: "32%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: reduced ? 0 : 0.9, ease: EDITORIAL_EASE }}
            className="select-none font-serif text-[clamp(3.6rem,14vw,12rem)] leading-[0.86] tracking-[-0.03em] text-paper"
          >
            {portfolioData.profile.name}
          </motion.p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/55">
          <span>© 2026 {portfolioData.profile.name} · Built with Next.js &amp; WebGL</span>
          <button
            type="button"
            onClick={scrollTop}
            className="inline-flex items-center gap-1.5 text-paper/80 transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper/50"
          >
            Back to top
            <ArrowUp className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
