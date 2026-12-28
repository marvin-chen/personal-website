import React from "react";
import type { Metadata } from "next";
import { FaGithub } from "react-icons/fa";
import { socialLinks } from "../config";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Technical work spanning web development, machine learning, and software engineering.",
};

const projects = [
  {
    title: "Signable",
    description:
      "ASL flashcard app with side-by-side comparison feature designed to help users learn American Sign Language through interactive visual learning.",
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
      "Novel multimodal neural network that combines image recognition and numerical data analysis to accurately classify Pokémon species.",
    techStack: ["Matplotlib", "Scikit-learn", "Python", "TensorFlow"],
    github: "https://github.com/marvin-chen/cos-independent-work",
    category: "Machine Learning",
  },
  {
    title: "TigerRetail",
    description:
      "User-friendly interface for peer-to-peer commerce on campus, facilitating safe and convenient transactions between students.",
    techStack: ["Svelte", "TypeScript"],
    github: "https://github.com/tigerappsorg/tigerretail-2",
    category: "E-commerce Platform",
  },
  {
    title: "Hoagie Mail",
    description:
      "Official email distribution system for clubs and organizations, efficiently serving over 5,000 students across campus.",
    techStack: ["TypeScript", "Go"],
    github: "https://github.com/HoagieClub/mail",
    category: "Communication System",
  },
];

export default function Projects() {
  return (
    <div className="space-y-12">
      <header className="max-w-measure space-y-2">
        <h1 className="text-title text-ink">Projects</h1>
        <p className="text-body text-muted">
          A showcase of my technical work spanning web development, machine
          learning, and software engineering.
        </p>
      </header>

      <ul className="divide-y divide-line border-t border-b border-line">
        {projects.map((project) => (
          <li key={project.title} className="py-7 space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
              <div className="min-w-0">
                <h2 className="text-heading text-ink">{project.title}</h2>
                <p className="text-meta text-muted">{project.category}</p>
              </div>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1.5 text-small font-medium text-ink underline decoration-line-strong underline-offset-[3px] hover:decoration-accent"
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
      </ul>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-small text-muted">
          Interested in collaborating? Explore more repositories on GitHub.
        </p>
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-control border border-line-strong bg-canvas px-4 py-2 text-small font-medium text-ink"
        >
          <FaGithub className="size-4" aria-hidden="true" />
          Explore More on GitHub
        </a>
      </div>
    </div>
  );
}
