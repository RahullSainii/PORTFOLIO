"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/components/motion-primitives";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const reduced = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-hairline/90 bg-paper/92 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-paper/95 via-paper/70 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10">
          <a
            href="#top"
            className="group flex items-baseline gap-2.5 text-ink no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
            aria-label={`${portfolioData.profile.name} home`}
          >
            <span className="font-serif text-[22px] leading-none tracking-[-0.01em] md:text-[25px]">
              {portfolioData.profile.name}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted transition-colors group-hover:text-ink sm:inline">
              TIET · &apos;27
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="editorial-link text-[13px] tracking-[0.01em] text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/resume"
              className="inline-flex items-center gap-1 border border-hairline bg-paper/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            >
              Résumé
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-hairline bg-paper/80 text-ink transition-colors hover:border-ink md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-paper px-6 pb-10 pt-24 md:hidden"
          >
            <nav aria-label="Mobile primary" className="flex flex-col border-t border-hairline">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-baseline justify-between border-b border-hairline py-5 font-serif text-4xl text-ink transition-opacity hover:opacity-70"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] tabular-nums text-ink-muted">
                    0{idx + 1}
                  </span>
                </a>
              ))}
              <Link
                href="/resume"
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-hairline py-5 font-serif text-4xl text-ink transition-opacity hover:opacity-70"
              >
                <span>Résumé</span>
                <ArrowUpRight className="h-5 w-5 text-ink-muted" />
              </Link>
            </nav>

            <div className="space-y-1 font-mono text-[11px] text-ink-muted">
              <p>{portfolioData.profile.location}</p>
              <p>{portfolioData.links.email}</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
