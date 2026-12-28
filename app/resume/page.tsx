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

const RESUME_PDF_PATH = "/resume.pdf";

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
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between animate-reveal-lead">
        <div className="max-w-measure space-y-2">
          <h1 className="text-title text-ink">Resume</h1>
          <p className="text-body text-muted">
            Education, experience, and qualifications. Last updated October 2025.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href={RESUME_PDF_PATH}
            download="Marvin_Chen_Resume.pdf"
            className="btn-primary"
          >
            <FaDownload className="size-3.5" aria-hidden="true" />
            Download PDF
          </a>
          <a
            href={RESUME_PDF_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <FaExternalLinkAlt className="size-3.5" aria-hidden="true" />
            Open PDF
          </a>
        </div>
      </header>

      <section
        aria-label="Embedded resume preview"
        className="overflow-hidden rounded-card border border-line bg-surface animate-reveal-support"
      >
        <iframe
          src={`${RESUME_PDF_PATH}#view=FitH`}
          title="Marvin Chen Resume"
          className="w-full h-[70dvh] min-h-[560px] sm:h-[880px] border-0 bg-canvas"
        />
      </section>

      <section
        aria-labelledby="explore-heading"
        className="border-t border-line pt-10 space-y-4"
      >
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
              <Icon
                className="size-4 text-muted transition-colors duration-150 group-hover:text-ink"
                aria-hidden="true"
              />
              <h3 className="text-small font-medium text-ink">{title}</h3>
              <p className="text-caption text-muted">{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
