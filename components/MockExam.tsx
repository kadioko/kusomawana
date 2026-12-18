"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import EmptyState from "@/components/EmptyState";
import { useWorkspace } from "@/lib/workspace";
import type { Topic } from "@/lib/types";
import MathText from "./MathText";

const EXAM_QUESTIONS = 10;
const EXAM_MINUTES = 15;

interface ExamQuestion {
  id: string;
  chapter: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface ExamState {
  questions: ExamQuestion[];
  answers: (number | null)[];
}

function buildExam(topics: Topic[]): ExamState {
  // Take one question from each chapter in turn until the exam holds EXAM_QUESTIONS,
  // so the chapters that get picked are random and every chapter has an equal chance.
  const pools = shuffle(topics).map((topic) => ({
    topic,
    questions: shuffle([...topic.quiz.questions]),
  }));
  const chosen: { chapter: string; q: Topic["quiz"]["questions"][number] }[] = [];
  for (let round = 0; chosen.length < EXAM_QUESTIONS; round++) {
    const ready = pools.filter((p) => round < p.questions.length);
    if (ready.length === 0) break;
    for (const p of ready) {
      if (chosen.length >= EXAM_QUESTIONS) break;
      chosen.push({ chapter: p.topic.title, q: p.questions[round] });
    }
  }
  const questions: ExamQuestion[] = chosen.map(({ chapter, q }) => {
    const options = shuffle([...q.options]);
    const correctIndex = options.indexOf(q.options[q.correctIndex]);
    return {
      id: q.id,
      chapter,
      prompt: q.prompt,
      options,
      correctIndex,
      explanation: q.explanation,
    };
  });
  shuffle(questions);
  return { questions, answers: questions.map(() => null) };
}

function shuffle<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function MockExam() {
  const { topics } = useWorkspace();
  const [exam, setExam] = useState<ExamState | null>(null);
  const [current, setCurrent] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_MINUTES * 60);
  const [submitted, setSubmitted] = useState(false);
  const submittedRef = useRef(false);

  const total = exam?.questions.length ?? 0;
  const answeredCount = exam?.answers.filter((a) => a !== null).length ?? 0;

  useEffect(() => {
    if (!exam || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          if (!submittedRef.current) {
            submittedRef.current = true;
            setSubmitted(true);
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [exam, submitted]);

  const score = useMemo(() => {
    if (!exam) return null;
    let correct = 0;
    const total = exam.questions.length;
    const byChapter = new Map<string, { correct: number; total: number }>();
    exam.questions.forEach((q, i) => {
      const entry = byChapter.get(q.chapter) ?? { correct: 0, total: 0 };
      entry.total += 1;
      if (exam.answers[i] === q.correctIndex) {
        correct += 1;
        entry.correct += 1;
      }
      byChapter.set(q.chapter, entry);
    });
    return { correct, total, percent: (correct / total) * 100, byChapter };
  }, [exam]);

  function start() {
    setExam(buildExam(topics));
    setCurrent(0);
    setSecondsLeft(EXAM_MINUTES * 60);
    setSubmitted(false);
    submittedRef.current = false;
  }

  function answer(index: number | null) {
    if (!exam || submitted) return;
    setExam((e) =>
      e ? { ...e, answers: e.answers.map((a, i) => (i === current ? index : a)) } : e,
    );
  }

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const timeLow = secondsLeft <= 60;
  const passed = score ? score.percent >= 40 : false;
  const availableCount = Math.min(
    EXAM_QUESTIONS,
    topics.reduce((n, t) => n + t.quiz.questions.length, 0),
  );

  if (topics.length === 0 && !exam) {
    return (
      <EmptyState
        title="No topics for the exam yet"
        message="The mock exam draws its questions from your topics. Add a topic in Settings first."
        action={{ href: "/settings", label: "Open Settings" }}
      />
    );
  }

  if (!exam) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-4xl">⏱️</p>
        <h2 className="mt-3 text-2xl font-bold">Mock exam</h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {availableCount} questions, drawn from across your chapters, in {EXAM_MINUTES} minutes.
          Score 40% or more to pass, just like the real thing. Answers are marked as you go;
          you can change them until you submit.
        </p>
        <button
          onClick={start}
          className="mt-6 rounded-full bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-500"
        >
          Start the exam
        </button>
      </div>
    );
  }

  if (submitted && score) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div
          className={`rounded-2xl border p-8 text-center ${
            passed
              ? "border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40"
              : "border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/40"
          }`}
        >
          <p className="text-4xl">{passed ? "🎉" : "💪"}</p>
          <h2 className="mt-2 text-3xl font-bold">
            {score.correct}/{score.total} — {Math.round(score.percent)}%
          </h2>
          <p
            className={`mt-2 font-semibold ${
              passed ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"
            }`}
          >
            {passed ? "Passed! Ready for the real paper." : "Below 40% — revisit the chapters you missed."}
          </p>
          <button
            onClick={start}
            className="mt-6 rounded-full bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-500"
          >
            Take it again
          </button>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 font-bold">Chapter breakdown</h3>
          <div className="space-y-2">
            {[...score.byChapter.entries()].map(([chapter, c]) => (
              <div key={chapter} className="flex items-center justify-between text-sm">
                <span className="text-zinc-600 dark:text-zinc-400">{chapter}</span>
                <span className="font-semibold">
                  {c.correct}/{c.total}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {exam.questions.map((q, i) => {
            const correct = exam.answers[i] === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">
                  Q{i + 1} · {q.chapter} · {correct ? "✅" : "❌"}
                </p>
                <p className="font-medium">
                  <MathText text={q.prompt} />
                </p>
                <p className="mt-3 text-sm">
                  <span className="font-semibold">Your answer:</span>{" "}
                  {exam.answers[i] !== null ? (
                    <MathText text={q.options[exam.answers[i]!]} />
                  ) : (
                    "— (unanswered)"
                  )}
                </p>
                <p className="mt-1 text-sm">
                  <span className="font-semibold">Correct:</span>{" "}
                  <MathText text={q.options[q.correctIndex]} />
                </p>
                <p className="mt-3 rounded-xl bg-zinc-50 p-3 text-sm text-zinc-600 dark:bg-zinc-950/40 dark:text-zinc-400">
                  <MathText text={q.explanation} />
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-400">
          Question {current + 1} of {total}
        </p>
        <p
          className={`rounded-full px-4 py-1.5 font-mono text-sm font-bold ${
            timeLow
              ? "animate-pulse bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
              : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200"
          }`}
        >
          {mins}:{secs}
        </p>
      </div>

      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-indigo-500 transition-all"
          style={{ width: `${(answeredCount / total) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">
          {exam.questions[current].chapter}
        </p>
        <p className="text-lg font-medium">
          <MathText text={exam.questions[current].prompt} />
        </p>
        <div className="mt-5 space-y-3">
          {exam.questions[current].options.map((option, i) => {
            const selected = exam.answers[current] === i;
            return (
              <button
                key={i}
                onClick={() => answer(i)}
                className={`block w-full rounded-xl border px-4 py-3 text-left transition ${
                  selected
                    ? "border-indigo-500 bg-indigo-50 dark:border-indigo-500 dark:bg-indigo-950/40"
                    : "border-zinc-200 hover:border-indigo-300 dark:border-zinc-800 dark:hover:border-indigo-700"
                }`}
              >
                <MathText text={option} />
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="rounded-full border border-zinc-300 px-5 py-2.5 font-semibold text-zinc-600 transition hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          ← Previous
        </button>
        {current < total - 1 ? (
          <button
            onClick={() => setCurrent((c) => Math.min(total - 1, c + 1))}
            className="rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
          >
            Next →
          </button>
        ) : (
          <button
            onClick={() => {
              submittedRef.current = true;
              setSubmitted(true);
            }}
            className="rounded-full bg-emerald-600 px-6 py-2.5 font-semibold text-white transition hover:bg-emerald-500"
          >
            Submit ({answeredCount}/{total} answered)
          </button>
        )}
      </div>
    </div>
  );
}