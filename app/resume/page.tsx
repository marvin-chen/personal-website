import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  FaDownload,
  FaExternalLinkAlt,
  FaBriefcase,
  FaCode,
  FaUsers,
} from "react-icons/fa";

export const metadata: Metadata = {
  title: "Resume",
  description: "Marvin Chen — resume, experience, and qualifications.",
};

const resumeLink =
  "https://drive.google.com/file/d/1n8N75ERAceBj_ZuXHF6Jeaur0aIvRXkg/view?usp=sharing";

const quickLinks = [
  {
    href: "/experience",
    title: "Work Experience",
    description: "Detailed work history",
    icon: FaBriefcase,
  },
  {
    href: "/projects",
    title: "Projects",
    description: "Portfolio showcase",
    icon: FaCode,
  },
  {
    href: "/extracurriculars",
    title: "Activities",
    description: "Leadership & involvement",
    icon: FaUsers,
  },
];

export default function Resume() {
  return (
    <div className="space-y-12">
      <header className="max-w-measure space-y-2 animate-reveal-lead">
        <h1 className="text-title text-ink">Resume</h1>
        <p className="text-body text-muted">
          Download or view my complete professional resume with detailed
          experience and qualifications.
        </p>
      </header>

      <section className="rounded-card border border-line bg-surface p-6 sm:p-8 space-y-5 animate-reveal-support">
        <div className="space-y-1.5">
          <h2 className="text-heading text-ink">Marvin Chen — Resume</h2>
          <p className="max-w-measure text-small text-body">
            A comprehensive overview of my education, experience, skills, and
            achievements in computer science and software development.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <FaExternalLinkAlt className="size-3.5" aria-hidden="true" />
            View Resume Online
          </a>
          <a
            href={resumeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <FaDownload className="size-3.5" aria-hidden="true" />
            Download PDF
          </a>
        </div>

        <p className="text-caption text-muted">Last updated: December 2024</p>
      </section>

      <section aria-labelledby="explore-heading" className="border-t border-line pt-10 space-y-4">
        <h2 id="explore-heading" className="text-heading text-ink">
          Explore More
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {quickLinks.map(({ href, title, description, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group rounded-card border border-line bg-canvas p-4 space-y-1.5 transition-[border-color,background-color,transform] duration-150 ease-out hover:border-line-strong hover:bg-surface active:scale-[0.99]"
            >
              <Icon className="size-4 text-muted transition-colors duration-150 group-hover:text-ink" aria-hidden="true" />
              <h3 className="text-small font-medium text-ink">{title}</h3>
              <p className="text-caption text-muted">{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
