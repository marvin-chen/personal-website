import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { TechChip } from "../components/tech-chip";
import { ScrollReveal } from "../components/scroll-reveal";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work experience across software engineering, healthcare technology, retail tech, and teaching.",
};

const experiences = [
  {
    title: "Software Engineer",
    company: "Color Health",
    date: "Jul 2026 - Present",
    type: "Customer Operations (Platform) Team",
    description:
      "Built an internal eligibility configuration tool that cut account setup time by 90% as enterprise accounts grew from 50+ to 150+, and designed a preprocessing pipeline for multi-client health plan feeds. Also created custom Claude Code Skills for automated diff analysis and same-day PR reviews.",
    techStack: ["Python", "TypeScript", "React", "PostgreSQL", "Claude"],
  },
  {
    title: "Information Technology Intern",
    company: "L'Oréal",
    date: "Jun 2025 - Aug 2025",
    type: "Retail Technology Team",
    description:
      "Documented integration patterns for a legacy POS system connecting to 5+ third-party APIs, and built interactive React clienteling prototypes tested in store demos with Aesop and Kiehl's teams.",
    techStack: ["Confluence", "React", "Node.js"],
  },
  {
    title: "Computer Science Undergraduate Course Assistant",
    company: "Princeton University",
    date: "Sep 2023 - May 2026",
    type: "Intro CS & Advanced Programming Techniques",
    description:
      "Mentored 300+ students across Intro CS and Advanced Programming Techniques, walking through core concepts and debugging strategies while helping refine automated grading scripts and rubrics.",
    techStack: ["Java", "Python", "HTML/CSS", "JavaScript"],
  },
  {
    title: "Trading System Development Intern",
    company: "Mirae Asset Securities",
    date: "Jun 2024 - Aug 2024",
    type: "Quant Algo Team",
    description:
      "Reduced critical-path latency by 15% in a C++ high-frequency trading platform by profiling production bottlenecks with GDB and removing unnecessary dynamic memory allocations.",
    techStack: ["C++"],
  },
  {
    title: "Business Fellow",
    company: "Alariss Global",
    date: "Winter 2023",
    type: "B2B Research",
    description:
      "Researched market and compensation trends and compiled salary benchmark reports using Tableau and Excel.",
    techStack: ["Tableau"],
  },
];

export default function Experience() {
  return (
    <div className="space-y-12">
      <header className="max-w-measure space-y-2 animate-reveal-lead">
        <h1 className="text-title text-ink">Work Experience</h1>
        <p className="text-body text-muted">
          Where I&apos;ve worked across healthcare software, retail technology,
          trading systems, and teaching.
        </p>
      </header>

      <ol className="divide-y divide-line border-t border-b border-line animate-reveal-body">
        {experiences.map((exp, index) => (
          <li key={`${exp.company}-${exp.title}`} className="py-7">
            <ScrollReveal delay={index > 0 ? 40 : 0} className="space-y-3">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="min-w-0">
                  <h2 className="text-heading text-ink">{exp.title}</h2>
                  <p className="text-small text-muted">
                    <span className="font-medium text-accent">{exp.company}</span>
                    {" / "}
                    {exp.type}
                  </p>
                </div>
                <time
                  className={`shrink-0 font-mono text-meta tabular-nums ${
                    exp.date.includes("Present")
                      ? "font-medium text-accent"
                      : "text-muted"
                  }`}
                >
                  {exp.date}
                </time>
              </div>

              <p className="max-w-measure text-body text-body">
                {exp.description}
              </p>

              <ul
                className="flex flex-wrap gap-1.5 pt-1"
                aria-label="Technologies used"
              >
                {exp.techStack.map((tech) => (
                  <li key={tech}>
                    <TechChip name={tech} />
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </li>
        ))}
      </ol>

      <ScrollReveal>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-small text-muted">
            Always happy to chat about interesting engineering problems or new
            ideas.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/resume" className="btn-primary">
              View Full Resume
            </Link>
            <Link href="/projects" className="btn-secondary">
              See Projects
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
