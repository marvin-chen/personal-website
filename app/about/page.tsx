import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { FaDownload } from "react-icons/fa";
import { TechChip } from "../components/tech-chip";
import { ScrollReveal } from "../components/scroll-reveal";

export const metadata: Metadata = {
  title: "About",
  description: "About Marvin Chen: background, technical skills, and resume.",
};

const RESUME_PDF_PATH = "/resume.pdf";

const skills = [
  {
    name: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "C/C++", "Java", "Go", "HTML/CSS"],
  },
  {
    name: "AI & Machine Learning",
    items: ["Anthropic SDK", "Claude", "PyTorch", "TensorFlow", "Scikit-learn", "Pydantic"],
  },
  {
    name: "Frameworks & Data",
    items: ["Next.js", "React", "FastAPI", "Flask", "Node.js", "Supabase", "PostgreSQL", "Pandas", "NumPy"],
  },
  {
    name: "Tools & Cloud",
    items: ["AWS", "Docker", "Kubernetes", "Git", "Pytest"],
  },
];

export default function About() {
  return (
    <div className="space-y-14">
      <header className="max-w-measure space-y-2 animate-reveal-lead">
        <h1 className="text-title text-ink">About Me</h1>
        <p className="text-lead text-muted">
          Hi, I&apos;m Marvin! I love building thoughtful software that makes
          everyday workflows simpler and faster.
        </p>
      </header>

      <section className="max-w-measure space-y-4 text-body text-body animate-reveal-body">
        <p>
          After graduating, I returned home to San Francisco and joined{" "}
          <strong className="font-medium text-ink">Color Health</strong> full
          time as a Software Engineer on the Customer Operations team. I build
          internal tools, data pipelines, and workflows that help our operations
          teams scale.
        </p>
        <p>
          Outside of work, I enjoy tinkering with AI agents and side projects,
          and keeping up with LLMs, developer tools, and full-stack engineering. 
          Also a huge foodie, ask me for food or matcha recs in SF!
        </p>
      </section>

      <ScrollReveal>
        <section aria-labelledby="skills-heading" className="border-t border-line pt-10">
          <h2 id="skills-heading" className="text-heading text-ink mb-6">
            Technical Skills
          </h2>

          <dl className="divide-y divide-line border-t border-b border-line">
            {skills.map((skill) => (
              <div
                key={skill.name}
                className="grid grid-cols-1 gap-2 py-3.5 sm:grid-cols-3 sm:items-center sm:gap-4"
              >
                <dt className="flex items-center gap-2 text-small font-medium text-ink">
                  <span
                    className="size-1.5 shrink-0 rounded-full bg-accent/80"
                    aria-hidden="true"
                  />
                  {skill.name}
                </dt>
                <dd className="sm:col-span-2">
                  <ul className="flex flex-wrap gap-1.5">
                    {skill.items.map((item) => (
                      <li key={item}>
                        <TechChip name={item} />
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section
          id="resume"
          aria-labelledby="resume-heading"
          className="border-t border-line pt-10 scroll-mt-8"
        >
          <div className="flex flex-col gap-5 rounded-card border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 id="resume-heading" className="text-heading text-ink">
                Resume
              </h2>
              <p className="text-small text-body">
                A full overview of my experience, education, and projects.
              </p>
              <p className="text-caption text-muted">
                Last updated: December 2026
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link href="/resume" className="btn-primary">
                View Resume
              </Link>
              <a
                href={RESUME_PDF_PATH}
                download="Marvin_Chen_Resume.pdf"
                className="btn-secondary"
              >
                <FaDownload className="size-3.5" aria-hidden="true" />
                Download PDF
              </a>
            </div>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
