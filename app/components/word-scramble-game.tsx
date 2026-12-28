"use client";

import { useState } from "react";
import { FaRedo, FaLightbulb } from "react-icons/fa";

interface WordData {
  word: string;
  hint: string;
  category: string;
}

const techWords: WordData[] = [
  { word: "JAVASCRIPT", hint: "Popular web programming language", category: "Languages" },
  { word: "PYTHON", hint: "Snake-named programming language", category: "Languages" },
  { word: "REACT", hint: "Facebook's UI library", category: "Frameworks" },
  { word: "ALGORITHM", hint: "Step-by-step problem solving method", category: "Concepts" },
  { word: "DATABASE", hint: "Organized collection of data", category: "Concepts" },
  { word: "FRONTEND", hint: "User-facing part of applications", category: "Development" },
  { word: "BACKEND", hint: "Server-side of applications", category: "Development" },
  { word: "DEBUGGING", hint: "Finding and fixing code errors", category: "Development" },
  { word: "GITHUB", hint: "Popular code hosting platform", category: "Tools" },
  { word: "TAILWIND", hint: "Utility-first CSS framework", category: "Tools" },
  { word: "DOCKER", hint: "Containerization platform", category: "Tools" },
];

export default function WordScrambleGame() {
  const [currentWord, setCurrentWord] = useState<WordData | null>(null);
  const [scrambledWord, setScrambledWord] = useState("");
  const [userGuess, setUserGuess] = useState("");
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [usedWords, setUsedWords] = useState<string[]>([]);

  const scrambleWord = (word: string): string => {
    const letters = word.split("");
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    return letters.join("");
  };

  const getRandomWord = (excluded: string[]): WordData => {
    const availableWords = techWords.filter((w) => !excluded.includes(w.word));
    const pool = availableWords.length > 0 ? availableWords : techWords;
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const startNewRound = (excluded: string[]) => {
    const word = getRandomWord(excluded);
    setCurrentWord(word);
    setUsedWords([...excluded, word.word]);
    setScrambledWord(scrambleWord(word.word));
    setUserGuess("");
    setShowHint(false);
    setIsCorrect(false);
  };

  const initializeGame = () => {
    setScore(0);
    setAttempts(0);
    setGameStarted(true);
    setGameComplete(false);
    setUsedWords([]);
    startNewRound([]);
  };

  const checkAnswer = () => {
    if (!currentWord) return;

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (userGuess.trim().toUpperCase() === currentWord.word) {
      setIsCorrect(true);
      setScore((prev) => prev + 1);

      setTimeout(() => {
        if (nextAttempts >= 5) {
          setGameComplete(true);
        } else {
          startNewRound(usedWords);
        }
      }, 1200);
    } else {
      setShowHint(true);
    }
  };

  const skipWord = () => {
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    if (nextAttempts >= 5) {
      setGameComplete(true);
    } else {
      startNewRound(usedWords);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && userGuess.trim()) {
      checkAnswer();
    }
  };

  return (
    <div className="rounded-card border border-line bg-surface p-6 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h3 className="text-body font-semibold text-ink">
            Tech Word Scramble
          </h3>
          <p className="text-small text-muted">
            Test your tech knowledge by unscrambling these words. Challenge: get
            at least 4 out of 5 correct.
          </p>
        </div>

        {!gameStarted ? (
          <button
            type="button"
            onClick={initializeGame}
            className="shrink-0 rounded-control bg-ink px-4 py-2 text-small font-medium text-canvas self-start"
          >
            Start Game
          </button>
        ) : (
          <div className="flex shrink-0 items-center gap-4 text-meta text-muted tabular-nums">
            <span>
              Score <strong className="font-mono text-ink">{score}</strong>
            </span>
            <span>
              Round{" "}
              <strong className="font-mono text-ink">
                {Math.min(attempts + 1, 5)}/5
              </strong>
            </span>
            <button
              type="button"
              onClick={initializeGame}
              className="inline-flex items-center gap-1.5 rounded-control border border-line-strong bg-canvas px-2.5 py-1 text-caption font-medium text-ink"
            >
              <FaRedo className="size-3" aria-hidden="true" />
              Reset
            </button>
          </div>
        )}
      </div>

      {gameComplete && (
        <div className="rounded-control border border-success/30 bg-success/5 p-5 space-y-1">
          <p className="text-body font-semibold text-ink">
            Game Complete — {score}/5
          </p>
          <p className="text-small text-body">
            {score >= 4
              ? "Excellent tech knowledge."
              : "Keep learning those tech terms."}
          </p>
        </div>
      )}

      {gameStarted && !gameComplete && currentWord && (
        <div className="space-y-4">
          {isCorrect ? (
            <div className="rounded-control border border-success/30 bg-success/5 p-5">
              <p className="text-small font-medium text-success">Correct</p>
              <p className="mt-1 font-mono text-heading text-ink">
                {currentWord.word}
              </p>
            </div>
          ) : (
            <>
              <div className="rounded-control border border-line bg-canvas p-5 space-y-2">
                <span className="inline-block rounded-control border border-line bg-surface px-2 py-0.5 text-caption text-muted">
                  {currentWord.category}
                </span>
                <p className="font-mono text-title tracking-widest text-ink">
                  {scrambledWord}
                </p>
              </div>

              {showHint && (
                <div className="flex items-start gap-2 rounded-control border border-line bg-canvas px-3.5 py-2.5 text-small text-body">
                  <FaLightbulb
                    className="mt-0.5 size-3.5 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <p>
                    <span className="font-medium text-ink">Hint:</span>{" "}
                    {currentWord.hint}
                  </p>
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={userGuess}
                  onChange={(e) => setUserGuess(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your answer..."
                  aria-label="Your guess"
                  className="flex-1 rounded-control border border-line-strong bg-canvas px-3 py-2 text-small text-ink placeholder:text-muted"
                  autoFocus
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={checkAnswer}
                    disabled={!userGuess.trim()}
                    className="rounded-control bg-ink px-4 py-2 text-small font-medium text-canvas disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Check
                  </button>
                  {!showHint && (
                    <button
                      type="button"
                      onClick={() => setShowHint(true)}
                      className="rounded-control border border-line-strong bg-canvas px-3 py-2 text-small font-medium text-ink"
                    >
                      Hint
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={skipWord}
                    className="rounded-control border border-line bg-canvas px-3 py-2 text-small text-muted hover:text-ink"
                  >
                    Skip
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
