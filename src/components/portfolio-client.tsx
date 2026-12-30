"use client";

import * as React from "react";
import { portfolioData, type ProjectItem } from "@/data/portfolio";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { ProjectsSection } from "@/components/projects-section";
import { ExperienceSection } from "@/components/experience-section";
import { SkillsSection } from "@/components/skills-section";
import { AchievementsSection } from "@/components/achievements-section";
import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";
import { CaseStudyModal } from "@/components/case-study-modal";

export function PortfolioClient() {
  const [selectedProject, setSelectedProject] = React.useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-paper"
      >
        Skip to selected work
      </a>

      <SiteHeader />

      <main>
        <HeroSection />
        <ProjectsSection
          projects={portfolioData.projects}
          onSelectProject={setSelectedProject}
        />
        <ExperienceSection items={portfolioData.experience} />
        <SkillsSection
          skills={portfolioData.skills}
          categories={portfolioData.skillCategories}
        />
        <AchievementsSection achievements={portfolioData.achievements} />
        <AboutSection />
        <ContactSection />
      </main>

      <SiteFooter />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
