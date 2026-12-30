import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { PrintButton } from "./print-button";

export const metadata: Metadata = {
  title: "Résumé — Rahul Saini",
  description:
    "Authoritative curriculum vitae of Rahul Saini — B.Tech Computer Engineering at TIET (CGPA 7.5 / 10.0), internships at Bluestock Fintech and Bold Analytics, and selected engineering projects.",
};

export default function ResumePage() {
  const { profile, links, experience, projects, achievements } = portfolioData;

  return (
    <div className="min-h-screen bg-paper text-ink">
      {/* Toolbar (hidden when printing) */}
      <div className="no-print sticky top-0 z-20 border-b border-hairline bg-paper/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link
            href="/"
            className="editorial-link font-mono text-[11px] uppercase tracking-[0.14em] text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>

          <PrintButton />
        </div>
      </div>

      {/* Print-ready A4 sheet */}
      <main className="mx-auto max-w-4xl px-5 py-10 md:px-8 md:py-14">
        <article className="resume-sheet border border-hairline bg-white p-8 text-[#141413] shadow-sm md:p-12">
          {/* Header */}
          <header className="border-b border-[#141413]/20 pb-6 text-center">
            <h1 className="font-serif text-5xl font-normal tracking-[-0.02em] text-[#141413]">
              {profile.name}
            </h1>
            <p className="mt-2 font-mono text-[11px] text-[#474642]">
              {profile.location} · {links.phone} ·{" "}
              <a href={`mailto:${links.email}`} className="underline underline-offset-2">
                {links.email}
              </a>
            </p>
            <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] text-[#141413]">
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                LinkedIn
              </a>
              <span className="text-[#dad6ca]">|</span>
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                GitHub
              </a>
              <span className="text-[#dad6ca]">|</span>
              <a
                href={links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2"
              >
                LeetCode (300+)
              </a>
            </p>
            <p className="mt-1 font-mono text-[11px] text-[#66645e]">
              {profile.university} · {profile.period} · CGPA {profile.cgpa}
            </p>
          </header>

          {/* Summary */}
          <section className="mt-6 space-y-2">
            <h2 className="border-b border-[#dad6ca] pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#141413]">
              Summary
            </h2>
            <p className="text-[13.5px] leading-relaxed text-[#3a3936]">
              Computer Engineering undergraduate (2027, CGPA {profile.cgpa}) skilled in Python,
              TypeScript, JavaScript (ES6+), React.js, FastAPI, Flask, SQL, Redis, Qdrant, and
              Docker. Built full-stack web applications, streaming hybrid RAG pipelines, document
              ETL workflows, and low-latency REST APIs, backed by 300+ DSA problems on LeetCode.
            </p>
          </section>

          {/* Education */}
          <section className="mt-6 space-y-2">
            <h2 className="border-b border-[#dad6ca] pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#141413]">
              Education
            </h2>
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13.5px]">
              <div>
                <p className="font-semibold text-[#141413]">{profile.university}</p>
                <p className="text-[#3a3936]">
                  {profile.degree} · <strong className="font-semibold">CGPA: {profile.cgpa}</strong>
                </p>
              </div>
              <div className="text-right font-mono text-[11px] text-[#66645e]">
                <p>{profile.location}</p>
                <p>{profile.period}</p>
              </div>
            </div>
            <p className="text-[12.5px] text-[#474642]">
              <span className="font-medium text-[#141413]">Relevant Coursework:</span>{" "}
              {profile.coursework.join(", ")}
            </p>
          </section>

          {/* Technical Skills */}
          <section className="mt-6 space-y-2">
            <h2 className="border-b border-[#dad6ca] pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#141413]">
              Technical Skills
            </h2>
            <div className="space-y-1 text-[13px] leading-relaxed text-[#3a3936]">
              <p>
                <strong className="font-semibold text-[#141413]">AI, LLMs &amp; Search:</strong>{" "}
                Generative AI, LLMs (Groq), Hybrid RAG, Semantic Embeddings, Vector Search, BM25,
                Cross-Encoder Reranking, Prompt Engineering, Agentic Workflows, Collaborative &amp;
                Content-Based Filtering
              </p>
              <p>
                <strong className="font-semibold text-[#141413]">Languages &amp; Data:</strong>{" "}
                Python (Pandas, NumPy, Scikit-learn), TypeScript, JavaScript (ES6+), SQL, C++, C,
                HTML5, CSS3, Document Ingestion &amp; ETL
              </p>
              <p>
                <strong className="font-semibold text-[#141413]">Full-Stack &amp; APIs:</strong>{" "}
                React.js, React Hooks, Context API, Redux, Tailwind CSS, Bootstrap, FastAPI, Flask,
                Node.js, RESTful APIs, JWT Authentication
              </p>
              <p>
                <strong className="font-semibold text-[#141413]">Databases &amp; Vector DBs:</strong>{" "}
                PostgreSQL, Qdrant (Vector DB), MySQL, Redis, MongoDB
              </p>
              <p>
                <strong className="font-semibold text-[#141413]">Tools &amp; DevOps:</strong>{" "}
                Git, GitHub, Docker, Docker Compose, pytest, Postman, Chrome DevTools, Render,
                Vercel, Figma, VS Code
              </p>
            </div>
          </section>

          {/* Experience */}
          <section className="mt-6 space-y-4">
            <h2 className="border-b border-[#dad6ca] pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#141413]">
              Experience
            </h2>
            {experience
              .filter((e) => e.type === "Internship")
              .map((item) => (
                <div key={item.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[14px] font-semibold text-[#141413]">
                      {item.role}, {item.organization}
                      {item.certificateUrl ? (
                        <>
                          {" "}
                          <a
                            href={item.certificateUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-[10.5px] font-normal text-[#474642] underline underline-offset-2"
                          >
                            [Certificate]
                          </a>
                        </>
                      ) : null}
                    </h3>
                    <span className="font-mono text-[11px] text-[#66645e]">{item.period}</span>
                  </div>
                  <ul className="list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-[#3a3936]">
                    {item.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
          </section>

          {/* Projects */}
          <section className="mt-6 space-y-4">
            <h2 className="border-b border-[#dad6ca] pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#141413]">
              Projects
            </h2>
            {projects.map((project) => (
                <div key={project.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[14px] font-semibold text-[#141413]">
                      {project.title} — {project.subtitle}
                    </h3>
                    {project.period ? (
                      <span className="font-mono text-[11px] text-[#66645e]">{project.period}</span>
                    ) : null}
                  </div>
                  <p className="font-mono text-[11px] italic text-[#55544f]">
                    {project.stack.join(", ")}
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-[#3a3936]">
                    {project.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <p className="flex flex-wrap items-center gap-x-3 pt-0.5 font-mono text-[10.5px] text-[#141413]">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-2"
                    >
                      GitHub
                    </a>
                    {project.links.liveDemo ? (
                      <>
                        <span className="text-[#dad6ca]">|</span>
                        <a
                          href={project.links.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2"
                        >
                          Live Demo
                        </a>
                      </>
                    ) : null}
                    {project.links.ci ? (
                      <>
                        <span className="text-[#dad6ca]">|</span>
                        <a
                          href={project.links.ci}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline underline-offset-2"
                        >
                          CI Run
                        </a>
                      </>
                    ) : null}
                  </p>
                </div>
              ))}
          </section>

          {/* Leadership & Achievements */}
          <section className="mt-6 space-y-2">
            <h2 className="border-b border-[#dad6ca] pb-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#141413]">
              Leadership &amp; Achievements
            </h2>
            <ul className="list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-[#3a3936]">
              <li>
                <strong className="font-semibold text-[#141413]">
                  Executive Member, URJA Society (2024 – Present):
                </strong>{" "}
                Coordinated university-scale events with 2,200+ participants across cross-functional
                student teams, managing budgeting, scheduling, and stakeholder communication.
              </li>
              {achievements.map((item) => (
                <li key={item.index}>
                  <strong className="font-semibold text-[#141413]">{item.title}</strong> —{" "}
                  {item.subtitle}
                  {item.certificateUrl ? (
                    <>
                      {" "}
                      <a
                        href={item.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[10.5px] text-[#474642] underline underline-offset-2"
                      >
                        [{item.certificateLabel === "LeetCode Profile" ? "Profile" : "Certificate"}]
                      </a>
                    </>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          {/* Spoken Languages */}
          <footer className="mt-6 border-t border-[#dad6ca] pt-3 font-mono text-[11px] text-[#66645e]">
            Languages: {profile.spokenLanguages.join(" · ")}
          </footer>
        </article>
      </main>
    </div>
  );
}
