import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience across software engineering, retail technology, and academia.",
};

const experiences = [
  {
    title: "Information Technology Intern",
    company: "L'Oréal",
    date: "Jun 2025 – Aug 2025",
    type: "Technology",
    description:
      "AMER Retail Omnisales Technology Team. Streamlined legacy POS integrations by producing technical documentation for 5+ interconnected systems. Piloted clienteling prototypes, streamlining online-to-offline customer flow for 3+ retail locations.",
    techStack: ["Confluence", "POS Systems (Retail Tech)", "React", "Node.js"],
  },
  {
    title: "Computer Science Undergraduate Course Assistant",
    company: "Princeton University",
    date: "Ongoing",
    type: "Academic",
    description:
      "Grade and provide feedback for CS courses, including Intro CS and Advanced Programming Techniques. Assist students with programming concepts and debugging.",
    techStack: ["Java", "Python", "HTML/CSS", "JavaScript"],
  },
  {
    title: "Trading System Development Intern",
    company: "Mirae Asset Securities",
    date: "Jun 2024 – Aug 2024",
    type: "Technology",
    description:
      "Enhanced trading platform performance and improved end-to-end critical path latency. Worked on high-frequency trading systems and optimization.",
    techStack: ["C++"],
  },
  {
    title: "Business Fellow",
    company: "Alariss Global",
    date: "Winter 2023",
    type: "Research",
    description:
      "Performed research and data analysis, compiled salary benchmark reports using Tableau/Excel. Analyzed market trends and compensation data.",
    techStack: ["Tableau", "Excel"],
  },
];

export default function Experience() {
  return (
    <div className="space-y-12">
      <header className="max-w-measure space-y-2">
        <h1 className="text-title text-ink">Work Experience</h1>
        <p className="text-body text-muted">
          My journey through academia, technology, and business; simultaneously
          building skills and making an impact.
        </p>
      </header>

      <ol className="divide-y divide-line border-t border-b border-line">
        {experiences.map((exp) => (
          <li key={`${exp.company}-${exp.title}`} className="py-7 space-y-3">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="min-w-0">
                <h2 className="text-heading text-ink">{exp.title}</h2>
                <p className="text-small text-muted">
                  <span className="font-medium text-ink">{exp.company}</span>
                  {" / "}
                  {exp.type}
                </p>
              </div>
              <time className="shrink-0 font-mono text-meta text-muted tabular-nums">
                {exp.date}
              </time>
            </div>

            <p className="max-w-measure text-body text-body">
              {exp.description}
            </p>

            <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Technologies used">
              {exp.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-control border border-line bg-surface px-2.5 py-0.5 text-caption text-body"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-small text-muted">
          Interested in working together? I&apos;m always open to new
          opportunities.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/about#resume"
            className="inline-flex items-center rounded-control bg-ink px-4 py-2 text-small font-medium text-canvas"
          >
            View Full Resume
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-control border border-line-strong bg-canvas px-4 py-2 text-small font-medium text-ink"
          >
            See Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
