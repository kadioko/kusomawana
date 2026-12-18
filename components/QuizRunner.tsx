"use client";

import { useState } from "react";
import type { Quiz } from "@/lib/types";
import { useProgress } from "@/lib/progress";
import { useWorkspace } from "@/lib/workspace";
import MathText from "./MathText";

interface QuizRunnerProps {
  slug: string;
  quiz: Quiz;
}

type Phase = "answering" | "revealed" | "finished";

export default function QuizRunner({ slug, quiz }: QuizRunnerProps) {
  const { recordQuiz, recordAnswer } = useProgress();
  const { user } = useWorkspace();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>("answering");
  const [score, setScore] = useState(0);

  const question = quiz.questions[index];
  const total = quiz.questions.length;
  const isCorrect = selected === question.correctIndex;

  function submit() {
    if (selected === null) return;
    if (isCorrect) setScore((s) => s + 1);
    recordAnswer(slug, question.id, isCorrect);
    setPhase("revealed");
  }

  function next() {
    if (index + 1 >= total) {
      const finalScore = score;
      setPhase("finished");
      recordQuiz(slug, finalScore, total);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setPhase("answering");
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setPhase("answering");
    setScore(0);
  }

  if (phase === "finished") {
    const percent = Math.round((score / total) * 100);
    const name = user ? `, ${user}` : "";
    const message =
      percent >= 80
        ? `Top form${name}! You are ready for this one.`
        : percent >= 60
          ? "Solid — a bit more practice."
          : "Keep pushing, review the notes and try again.";
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-5xl font-bold">
          {score}/{total}
        </p>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          {percent}% &middot; {message}
        </p>
        <button
          onClick={restart}
          className="mt-6 rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
        >
          Retake quiz
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-sm text-zinc-500">
        <span>
          Question {index + 1} of {total}
        </span>
        <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">
          Score: {score}
        </span>
      </div>
      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-5 text-xl font-semibold">
          <MathText text={question.prompt} />
        </h2>

        <div className="space-y-3">
          {question.options.map((option, i) => {
            let style =
              "border-zinc-200 hover:border-indigo-300 hover:bg-indigo-50 dark:border-zinc-700 dark:hover:bg-indigo-950/40";
            if (phase === "revealed") {
              if (i === question.correctIndex) {
                style =
                  "border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-200";
              } else if (i === selected) {
                style =
                  "border-red-400 bg-red-50 text-red-800 dark:border-red-500 dark:bg-red-950/40 dark:text-red-200";
              } else {
                style =
                  "border-zinc-200 opacity-50 dark:border-zinc-700";
              }
            }
            return (
              <button
                key={i}
                disabled={phase === "revealed"}
                onClick={() => setSelected(i)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition ${style}`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-semibold dark:bg-zinc-800">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1">
                  <MathText text={option} />
                </span>
                {phase === "revealed" && i === question.correctIndex && (
                  <span className="text-emerald-600">✓</span>
                )}
                {phase === "revealed" && i === selected && !isCorrect && (
                  <span className="text-red-500">✗</span>
                )}
              </button>
            );
          })}
        </div>

        {phase === "revealed" && (
          <div
            className={`mt-5 rounded-xl border p-4 text-sm ${
              isCorrect
                ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30"
                : "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30"
            }`}
          >
            <p className="mb-1 font-semibold">
              {isCorrect ? "Correct!" : "Not quite."}
            </p>
            <p className="text-zinc-700 dark:text-zinc-300">
              <MathText text={question.explanation} />
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end">
          {phase === "answering" ? (
            <button
              onClick={submit}
              disabled={selected === null}
              className="rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-40"
            >
              Check answer
            </button>
          ) : (
            <button
              onClick={next}
              className="rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
            >
              {index + 1 >= total ? "See results" : "Next question"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}