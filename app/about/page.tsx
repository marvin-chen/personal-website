import React from "react";
import type { Metadata } from "next";
import { FaExternalLinkAlt } from "react-icons/fa";

export const metadata: Metadata = {
  title: "About",
  description: "About Marvin Chen — education, core technologies, and resume.",
};

const resumeLink =
  "https://drive.google.com/file/d/11IFZPgodvg4nvAYTpNK8aUfzt3xMWazl/view?usp=sharing";

const highlights = [
  {
    title: "Education",
    description:
      "Computer Science student at Princeton University with focus on AI and software engineering.",
  },
  {
    title: "Technical Skills",
    description:
      "Proficient in Python, Java, JavaScript, and modern web development frameworks.",
  },
];

const technologies = ["Python", "JavaScript", "React", "TypeScript"];

export default function About() {
  return (
    <div className="space-y-14">
      <header className="max-w-measure space-y-2">
        <h1 className="text-title text-ink">About Me</h1>
        <p className="text-lead text-muted">
          I&apos;m Marvin. My passion lies in leveraging technology to solve
          complex problems and create innovative solutions.
        </p>
      </header>

      <section className="max-w-measure space-y-4 text-body text-body">
        <p>
          With a strong foundation in programming, I&apos;m always eager to
          learn and apply new technologies. My academic journey has equipped me
          with skills in machine learning, data analysis, and software
          development.
        </p>
        <p>
          Beyond academics, I enjoy contributing to open-source projects,
          reading up on the latest tech trends, and engaging with the tech
          community. I believe in the power of collaboration and continuous
          learning to drive innovation.
        </p>
        <p>
          I&apos;m passionate about creating impactful solutions that bridge the
          gap between technology and real-world problems, particularly in areas
          like AI, web development, and data science.
        </p>
      </section>

      <section aria-labelledby="highlights-heading" className="border-t border-line pt-10">
        <h2 id="highlights-heading" className="text-heading text-ink mb-6">
          Focus &amp; Technologies
        </h2>

        <dl className="divide-y divide-line border-t border-b border-line">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-3 sm:gap-4"
            >
              <dt className="text-small font-medium text-ink">{item.title}</dt>
              <dd className="text-small text-body sm:col-span-2">
                {item.description}
              </dd>
            </div>
          ))}
          <div className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-3 sm:gap-4 sm:items-center">
            <dt className="text-small font-medium text-ink">
              Core Technologies
            </dt>
            <dd className="sm:col-span-2">
              <ul className="flex flex-wrap gap-1.5">
                {technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-control border border-line bg-surface px-2.5 py-0.5 text-caption text-body"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </section>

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
              Complete overview of experience, education, and qualifications.
            </p>
            <p className="text-caption text-muted">
              Last updated: October 2025
            </p>
          </div>

          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-control bg-ink px-4 py-2 text-small font-medium text-canvas"
          >
            <FaExternalLinkAlt className="size-3.5" aria-hidden="true" />
            View Online
          </a>
        </div>
      </section>
    </div>
  );
}
