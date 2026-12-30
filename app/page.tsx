import Image from "next/image";
import Link from "next/link";
import { socialLinks } from "./config";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ContactForm from "./components/contact-form";
import { ScrollReveal } from "./components/scroll-reveal";

const selectedExperience = [
  {
    role: "Software Engineer",
    company: "Color Health",
    date: "Jul 2026 - Present",
    summary: "Internal eligibility tools and data pipelines for Customer Operations.",
  },
  {
    role: "Information Technology Intern",
    company: "L'Oréal",
    date: "Jun - Aug 2025",
    summary: "Retail POS integrations and React clienteling prototypes for Aesop and Kiehl's.",
  },
  {
    role: "Trading System Development Intern",
    company: "Mirae Asset Securities",
    date: "Jun - Aug 2024",
    summary: "C++ critical-path latency optimization for a high-frequency trading platform.",
  },
];

const selectedProjects = [
  {
    title: "Prior-Auth MCP Agent",
    category: "AI & Healthcare",
    summary: "Prior-authorization agent cross-checking clinical notes against CMS policies.",
    href: "https://github.com/marvin-chen/prior-auth-mcp",
  },
  {
    title: "Little Spectrum",
    category: "Full-Stack Platform",
    summary: "Multiplayer web platform running six games on a shared engine.",
    href: "https://github.com/marvin-chen/little-spectrum",
  },
  {
    title: "Hoagie Mail",
    category: "Communication System",
    summary: "Campus email distribution system serving 5,000+ Princeton students.",
    href: "https://github.com/HoagieClub/mail",
  },
];

export default function Page() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 max-w-measure space-y-5 animate-reveal-lead">
          <div className="space-y-2">
            <h1 className="text-title sm:text-display text-ink">Marvin Chen</h1>
            <p className="text-lead text-muted">
              Software Engineer at Color Health
            </p>
          </div>

          <p className="text-body text-body">
            Born and raised in San Francisco, I graduated from{" "}
            <strong className="font-medium text-ink">
              Princeton University
            </strong>{" "}
            in May 2026 with a B.S.E. in{" "}
            <strong className="font-medium text-ink">Computer Science</strong>{" "}
            and minors in{" "}
            <strong className="font-medium text-ink">Finance</strong> and{" "}
            <strong className="font-medium text-ink">East Asian Studies</strong>.
            Now I&apos;m back home working full time as a software engineer at{" "}
            <strong className="font-medium text-ink">Color Health</strong>.{" "}
            <Link href="/about" className="link-inline text-small">
              More about me
            </Link>
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <FaLinkedin className="size-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <FaGithub className="size-4" aria-hidden="true" />
              GitHub
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center px-2 py-2 text-small text-muted transition-colors duration-150 hover:text-ink"
            >
              Resume
            </Link>
          </div>
        </div>

        <div className="shrink-0 animate-reveal-support">
          <div className="relative overflow-hidden rounded-card size-32 sm:size-40 shadow-[0_10px_28px_-10px_rgb(var(--accent)/0.22)]">
            <Image
              src="/Headshot.jpg"
              alt="Marvin Chen"
              width={320}
              height={320}
              priority
              className="size-full object-cover"
            />
            <span
              className="pointer-events-none absolute inset-0 rounded-card ring-1 ring-inset ring-ink/10"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* Selected Experience */}
      <section
        aria-labelledby="selected-experience-heading"
        className="border-t border-line pt-10 animate-reveal-body"
      >
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 id="selected-experience-heading" className="text-heading text-ink">
            Experience
          </h2>
          <Link href="/experience" className="link-inline text-small">
            All experience
          </Link>
        </div>

        <ul className="divide-y divide-line border-t border-b border-line">
          {selectedExperience.map((item) => (
            <li key={item.company} className="py-4 space-y-1">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="text-small text-ink">
                  <span className="font-medium">{item.role}</span>
                  <span className="text-muted"> · </span>
                  <span className="font-medium text-accent">{item.company}</span>
                </p>
                <time
                  className={`shrink-0 font-mono text-caption tabular-nums ${
                    item.date.includes("Present")
                      ? "font-medium text-accent"
                      : "text-muted"
                  }`}
                >
                  {item.date}
                </time>
              </div>
              <p className="text-small text-muted">{item.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Selected Projects */}
      <ScrollReveal>
        <section
          aria-labelledby="selected-projects-heading"
          className="border-t border-line pt-10"
        >
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2 id="selected-projects-heading" className="text-heading text-ink">
              Projects
            </h2>
            <Link href="/projects" className="link-inline text-small">
              All projects
            </Link>
          </div>

          <ul className="divide-y divide-line border-t border-b border-line">
            {selectedProjects.map((project) => (
              <li key={project.title} className="py-4 space-y-1">
                <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="text-small text-ink">
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-inline font-medium"
                    >
                      {project.title}
                    </a>
                    <span className="text-muted"> · </span>
                    <span className="text-meta text-accent">
                      {project.category}
                    </span>
                  </p>
                </div>
                <p className="text-small text-muted">{project.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      </ScrollReveal>

      {/* Contact */}
      <ScrollReveal>
        <section
          aria-labelledby="contact-heading"
          className="border-t border-line pt-10"
        >
          <ContactForm />
        </section>
      </ScrollReveal>
    </div>
  );
}
