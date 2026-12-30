import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { SiPokemon } from "react-icons/si";
import { ScrollReveal } from "../components/scroll-reveal";

export const metadata: Metadata = {
  title: "Fun",
  description: "Beyond code and algorithms: languages, hiking, Pokémon, and a quick game.",
};

const WordScrambleGame = dynamic(
  () => import("../components/word-scramble-game")
);

const funFacts = [
  {
    title: "Polyglot",
    description:
      "I can speak three languages fluently: English, Mandarin, and Cantonese! I love learning languages and am currently learning Korean, Japanese, and thinking on starting Spanish.",
  },
  {
    title: "Pokémon Fan",
    description:
      "My (arguably) favorite Pokémon is Dragonite, which inspired my Pokémon Classifier project.",
  },
  {
    title: "Mountain Climber",
    description:
      "I'm an avid hiker and have climbed several mountains in South Korea. I have been to South Korea two summers in a row!",
  },
  {
    title: "AI Enthusiast",
    description:
      "In my free time, I enjoy reading tech blog posts about the latest trends in AI and machine learning. I got to see Dr. Fei-Fei Li in person at a tech talk, who inspired my interest in AI after reading her book 'The Worlds I See'.",
  },
  {
    title: "Traveler",
    description:
      "I've been to 19 states and 9 countries and counting. Always hoping to travel more for good food, good times, and good pics.",
  },
];

export default function Fun() {
  return (
    <div className="space-y-14">
      <header className="max-w-measure space-y-2 animate-reveal-lead">
        <h1 className="text-title text-ink">Beyond the Code</h1>
        <p className="text-body text-muted">
          Beyond code and algorithms, here&apos;s a bit of what makes me tick.
        </p>
      </header>

      <dl className="divide-y divide-line border-t border-b border-line animate-reveal-body">
        {funFacts.map((fact) => (
          <div
            key={fact.title}
            className="grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-3 sm:gap-6"
          >
            <dt className="flex items-center gap-2 text-small font-medium text-ink">
              <span>{fact.title}</span>
              {fact.title === "Pokémon Fan" && (
                <SiPokemon
                  className="size-10 shrink-0 text-[#2A75BB] dark:text-[#FFCB05]"
                  aria-hidden="true"
                />
              )}
            </dt>
            <dd className="text-small text-body sm:col-span-2">
              {fact.description}
            </dd>
          </div>
        ))}
      </dl>

      <ScrollReveal>
        <section aria-labelledby="game-heading" className="space-y-4">
          <h2 id="game-heading" className="text-heading text-ink">
            Let&apos;s Play a Game
          </h2>
          <WordScrambleGame />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <figure className="border-l-2 border-accent pl-5 py-1 max-w-measure">
          <blockquote className="text-lead text-ink">
            &ldquo;The best way to predict the future is to create it.&rdquo;
          </blockquote>
          <figcaption className="mt-2 text-meta text-muted">
            Peter Drucker
          </figcaption>
        </figure>
      </ScrollReveal>
    </div>
  );
}
