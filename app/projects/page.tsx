import React from "react";
import type { Metadata } from "next";
import { FaGithub } from "react-icons/fa";
import { SiPokemon } from "react-icons/si";
import { socialLinks } from "../config";
import { TechChip } from "../components/tech-chip";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Projects across AI agents, full-stack web apps, machine learning, and campus tools.",
};

const projects = [
  {
    title: "Prior-Auth MCP Agent",
    date: "Dec 2026 - Present",
    description:
      "A healthcare prior-authorization agent built with the Anthropic Python SDK and a 4-tool Python MCP server that cross-checks clinical notes against CMS coverage policies and ICD-10 codes. Enforces strict Pydantic outputs, deterministic citation verification, pre-flight PHI scrubbing, and prompt caching (62.9% lower input-token cost), backed by a 25-case Pytest eval suite.",
    techStack: ["Python", "Anthropic SDK", "Pydantic", "Pytest"],
    github: "https://github.com/marvin-chen/prior-auth-mcp",
    category: "AI & Healthcare",
  },
  {
    title: "Little Spectrum",
    date: "Oct 2026 - Present",
    description:
      "A full-stack multiplayer platform running 6 games on a shared engine for 30+ active users, with Supabase Row Level Security, SECURITY DEFINER functions, and signed-URL photo privacy. Built around a spec-driven agentic workflow with 3-tier CI covering unit tests, Postgres policy tests, and end-to-end suites.",
    techStack: ["TypeScript", "Next.js", "Supabase", "PostgreSQL"],
    github: "https://github.com/marvin-chen/little-spectrum",
    category: "Full-Stack Platform",
  },
  {
    title: "Signable",
    description:
      "An ASL flashcard app with a side-by-side video comparison view to help learners practice American Sign Language visually.",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Flask",
      "Jinja2",
      "Docker",
    ],
    category: "Web Application",
  },
  {
    title: "Pokémon Classifier",
    description:
      "A multimodal neural network that combines image classification with numerical stats to identify Pokémon species.",
    techStack: ["Scikit-learn", "Python", "TensorFlow"],
    github: "https://github.com/marvin-chen/cos-independent-work",
    category: "Machine Learning",
  },
  {
    title: "TigerRetail",
    description:
      "A peer-to-peer campus marketplace built for Princeton students to buy and sell items safely and easily.",
    techStack: ["Svelte", "TypeScript"],
    github: "https://github.com/tigerappsorg/tigerretail-2",
    category: "E-commerce Platform",
  },
  {
    title: "Hoagie Mail",
    description:
      "The official email distribution system for Princeton student clubs and organizations, serving over 5,000 students on campus.",
    techStack: ["TypeScript", "Go"],
    github: "https://github.com/HoagieClub/mail",
    category: "Communication System",
  },
];

export default function Projects() {
  return (
    <div className="space-y-12">
      <header className="max-w-measure space-y-2 animate-reveal-lead">
        <h1 className="text-title text-ink">Projects</h1>
        <p className="text-body text-muted">
          Things I&apos;ve built across AI systems, full-stack web apps, machine
          learning, and campus tools.
        </p>
      </header>

      <ul className="divide-y divide-line border-t border-b border-line animate-reveal-body">
        {projects.map((project) => (
          <li key={project.title} className="py-7 space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-heading text-ink">{project.title}</h2>
                  {project.title === "Pokémon Classifier" && (
                    <SiPokemon
                      className="size-10 shrink-0 text-[#2A75BB] dark:text-[#FFCB05]"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <p className="text-meta font-medium text-accent">
                  {project.category}
                  {project.date ? (
                    <span className="font-normal text-muted">
                      {" · "}
                      {project.date}
                    </span>
                  ) : null}
                </p>
              </div>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-inline inline-flex shrink-0 items-center gap-1.5 text-small font-medium"
                >
                  <FaGithub className="size-3.5" aria-hidden="true" />
                  Source
                </a>
              )}
            </div>

            <p className="max-w-measure text-body text-body">
              {project.description}
            </p>

            <ul className="flex flex-wrap gap-1.5 pt-1" aria-label="Technology stack">
              {project.techStack.map((tech) => (
                <li key={tech}>
                  <TechChip name={tech} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-small text-muted">
          Want to see more or collaborate on something? Check out my GitHub.
        </p>
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          <FaGithub className="size-4" aria-hidden="true" />
          Explore More on GitHub
        </a>
      </div>
    </div>
  );
}
