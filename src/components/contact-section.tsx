"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/motion-primitives";

export function ContactSection() {
  const [copied, setCopied] = React.useState(false);
  const { links, profile } = portfolioData;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const socialProfiles = [
    { label: "GitHub", href: links.github },
    { label: "LinkedIn", href: links.linkedin },
    { label: "LeetCode", href: links.leetcode },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-hairline bg-paper-soft/55"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <SectionHeader index="06" label="Contact" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="space-y-6 lg:col-span-8">
            <h2
              id="contact-heading"
              className="font-serif text-[clamp(2.8rem,6.5vw,5.75rem)] font-normal leading-[0.95] tracking-[-0.025em] text-ink"
            >
              Let&apos;s build something dependable.
            </h2>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={`mailto:${links.email}`}
                className="editorial-link break-all font-serif text-[clamp(1.5rem,3vw,2.35rem)] italic text-ink"
              >
                {links.email}
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full border border-hairline bg-paper px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
                aria-label="Copy email address to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6 lg:col-span-4">
            <div className="space-y-3 border-t border-hairline pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Direct
              </p>
              <p className="text-sm text-ink">{links.phone}</p>
              <p className="text-sm text-ink-secondary">{profile.location}</p>
            </div>

            <div className="space-y-3 border-t border-hairline pt-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Profiles
              </p>
              <div className="flex flex-col gap-2.5">
                {socialProfiles.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link w-fit text-sm text-ink"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
