import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { FaExternalLinkAlt } from "react-icons/fa";
import { TechChip } from "../components/tech-chip";

export const metadata: Metadata = {
  title: "About",
  description: "About Marvin Chen — background, technical skills, and resume.",
};

const resumeLink =
  "https://drive.google.com/file/d/11IFZPgodvg4nvAYTpNK8aUfzt3xMWazl/view?usp=sharing";

const skills = [
  {
    name: "Programming",
    items: ["Python", "Java", "JavaScript", "TypeScript", "C/C++"],
  },
  {
    name: "Machine Learning",
    items: ["TensorFlow", "PyTorch", "Scikit-learn"],
  },
  { name: "Web Development", items: ["React", "Next.js", "Node.js"] },
  { name: "Data Analysis", items: ["Pandas", "NumPy"] },
];

export default function About() {
  return (
    <div className="space-y-14">
      <header className="max-w-measure space-y-2 animate-reveal-lead">
        <h1 className="text-title text-ink">About Me</h1>
        <p className="text-lead text-muted">
          I&apos;m Marvin. My passion lies in leveraging technology to solve
          complex problems and create innovative solutions.
        </p>
      </header>

      <section className="max-w-measure space-y-4 text-body text-body animate-reveal-body">
        <p>
          I&apos;m a fourth-year{" "}
          <strong className="font-medium text-ink">Computer Science</strong>{" "}
          student at{" "}
          <strong className="font-medium text-ink">Princeton University</strong>{" "}
          with minors in{" "}
          <strong className="font-medium text-ink">Finance</strong> and{" "}
          <strong className="font-medium text-ink">East Asian Studies</strong>,
          graduating in Spring 2026.
        </p>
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

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link href="/resume" className="btn-primary">
              View Resume
            </Link>
            <a
              href={resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FaExternalLinkAlt className="size-3.5" aria-hidden="true" />
              Google Drive
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
