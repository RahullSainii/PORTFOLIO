"use client";

import * as React from "react";
import { portfolioData } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/motion-primitives";

export function AboutSection() {
  const { profile } = portfolioData;

  const metadata = [
    { label: "Degree", value: profile.degree },
    { label: "Institution", value: `${profile.university}, Patiala` },
    { label: "Batch", value: profile.period },
    { label: "CGPA", value: profile.cgpa },
    { label: "Coursework", value: profile.coursework.join(" · ") },
    { label: "Languages", value: profile.spokenLanguages.join(" · ") },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-hairline"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        <SectionHeader index="05" label="About" />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait & editorial companion plate */}
          <Reveal className="space-y-6 lg:col-span-5">
            <figure className="space-y-3">
              <div className="overflow-hidden border border-hairline bg-paper-soft">
                <img
                  src="/images/rahul-portrait.jpg"
                  alt="Portrait of Rahul Saini, Computer Engineering student at Thapar Institute of Engineering & Technology"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-[50%_28%] grayscale-[0.9] contrast-[1.04] transition-all duration-700 hover:grayscale-0"
                />
              </div>
              <figcaption className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                <span>Portrait · {profile.name}</span>
                <span>{profile.location}</span>
              </figcaption>
            </figure>

            <figure className="hidden space-y-2.5 sm:block">
              <div className="overflow-hidden border border-hairline bg-paper-soft">
                <img
                  src="/images/optical-prism.jpg"
                  alt="Clear optical glass prism resting on textured warm plaster with subtle refracted edge light"
                  loading="lazy"
                  className="aspect-[16/7] w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                <span>Plate 02 · Clarity &amp; Refraction</span>
                <span>{profile.coordinates}</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Grounded narrative + academic ledger */}
          <Reveal delay={0.08} className="space-y-10 lg:col-span-7">
            <div className="space-y-5">
              <h2
                id="about-heading"
                className="font-serif text-[clamp(2.3rem,4.5vw,3.9rem)] font-normal leading-[1.03] tracking-[-0.02em] text-ink"
              >
                Practical engineering, anchored in fundamentals.
              </h2>
              <p className="max-w-2xl text-[17px] leading-relaxed text-ink">
                {profile.bioLead}
              </p>
              <p className="max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
                {profile.bioBody}
              </p>
            </div>

            <dl className="divide-y divide-hairline border-y border-hairline">
              {metadata.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted sm:col-span-4">
                    {row.label}
                  </dt>
                  <dd className="text-[14px] leading-relaxed text-ink sm:col-span-8">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
