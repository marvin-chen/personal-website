import React from "react";
import type { Metadata } from "next";
import { ScrollReveal } from "../components/scroll-reveal";

export const metadata: Metadata = {
  title: "Extracurriculars",
  description:
    "Campus involvement and leadership experiences at Princeton University.",
};

const extracurriculars = [
  {
    title: "COS (Computer Science) Council",
    role: "President, Academic Chair",
    description:
      "Led academic initiatives for 800+ Princeton CS students from May 2023 to May 2026, launching a mentorship program and hands-on coding workshops while bridging communication between students and faculty.",
    category: "Leadership",
  },
  {
    title: "Chinese Language Association",
    role: "President and Senior Advisor",
    description:
      "Expanded club by 250% and onboarded current board members. Led cultural events and language learning initiatives.",
    category: "Leadership",
  },
  {
    title: "Koko Pops Dance Company",
    role: "Production Team - Lighting Operator",
    description:
      "Controlled the lighting system for a dance performance with 100+ attendees. Managed technical aspects of live performances.",
    category: "Arts & Culture",
  },
  {
    title: "Association of Computing Machinery (ACM)",
    role: "Workshop Chair",
    description:
      "Regularly practiced competitive programming skills and enhanced data structures and algorithms knowledge through workshops and competitions.",
    category: "Technical",
  },
  {
    title: "BSE Interactor",
    role: "Student Advisor",
    description:
      "Advised 10+ freshmen on the engineering track regarding courses and academic life. Provided mentorship and academic guidance.",
    category: "Mentorship",
  },
  {
    title: "Community Action Freshman Orientation",
    role: "Orientation Leader",
    description:
      "Guided freshmen through orientation and provided tips about campus life and beyond. Facilitated smooth transition to university life.",
    category: "Community Service",
  },
];

const stats = [
  { value: "6+", label: "Organizations" },
  { value: "1000+", label: "Students Impacted" },
];

export default function Extracurriculars() {
  return (
    <div className="space-y-12">
      <header className="max-w-measure space-y-2 animate-reveal-lead">
        <h1 className="text-title text-ink">Extracurricular Activities</h1>
        <p className="text-body text-muted">
          Campus communities and leadership roles from my time at Princeton that
          meant a lot to me.
        </p>
      </header>

      <dl className="grid grid-cols-2 divide-x divide-line rounded-card border border-line bg-surface animate-reveal-support">
        {stats.map((stat) => (
          <div key={stat.label} className="px-4 py-4 sm:px-6">
            <dt className="text-caption text-muted">{stat.label}</dt>
            <dd className="mt-1 font-mono text-heading font-semibold text-accent tabular-nums">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <ul className="divide-y divide-line border-t border-b border-line animate-reveal-body">
        {extracurriculars.map((activity, index) => (
          <li key={activity.title} className="py-6">
            <ScrollReveal delay={index > 0 ? 40 : 0} className="space-y-2">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div className="min-w-0">
                  <h2 className="text-heading text-ink">{activity.title}</h2>
                  <p className="text-small font-medium text-body">
                    {activity.role}
                  </p>
                </div>
                <span className="shrink-0 rounded-control border border-accent/20 bg-accent/10 px-2.5 py-0.5 text-caption font-medium text-accent self-start">
                  {activity.category}
                </span>
              </div>
              <p className="max-w-measure text-body text-body pt-1">
                {activity.description}
              </p>
            </ScrollReveal>
          </li>
        ))}
      </ul>
    </div>
  );
}
