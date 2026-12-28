import Image from "next/image";
import Link from "next/link";
import { socialLinks } from "./config";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import ContactForm from "./components/contact-form";
import { TechChip } from "./components/tech-chip";

const skills = [
  { name: "Programming", items: ["Python", "Java", "JavaScript", "C/C++"] },
  {
    name: "Machine Learning",
    items: ["TensorFlow", "PyTorch", "Scikit-learn"],
  },
  { name: "Web Development", items: ["React", "Next.js", "Node.js"] },
  { name: "Data Analysis", items: ["Pandas", "NumPy", "Matplotlib"] },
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
              Computer Science student at Princeton University
            </p>
          </div>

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
              href="/projects"
              className="inline-flex items-center px-2 py-2 text-small text-muted transition-colors duration-150 hover:text-ink"
            >
              Projects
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

      {/* Bio */}
      <section aria-labelledby="about-heading" className="border-t border-line pt-10 animate-reveal-body">
        <h2 id="about-heading" className="text-heading text-ink mb-5">
          Background
        </h2>
        <div className="max-w-measure space-y-4 text-body text-body">
          <p>
            I&apos;m a fourth-year{" "}
            <strong className="font-medium text-ink">Computer Science</strong>{" "}
            student at{" "}
            <strong className="font-medium text-ink">
              Princeton University
            </strong>{" "}
            with minors in{" "}
            <strong className="font-medium text-ink">Finance</strong> and{" "}
            <strong className="font-medium text-ink">East Asian Studies</strong>,
            graduating in Spring 2026.
          </p>
          <p>
            My technical expertise spans programming in Python, Java,
            JavaScript, and C/C++, with hands-on experience in web development,
            data analysis, and machine learning applications.
          </p>
          <p>
            I&apos;ve developed several projects involving web applications,
            machine learning models, and data analysis tools. These experiences
            have allowed me to apply theoretical knowledge to real-world
            problems and contribute to open-source communities.
          </p>
        </div>
      </section>

      {/* Technical Skills */}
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
                <span className="size-1.5 shrink-0 rounded-full bg-accent/80" aria-hidden="true" />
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

      {/* Contact */}
      <section aria-labelledby="contact-heading" className="border-t border-line pt-10">
        <ContactForm />
      </section>
    </div>
  );
}
