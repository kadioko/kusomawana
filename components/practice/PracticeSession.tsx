"use client";

import { useState } from "react";
import MathText from "@/components/MathText";
import { useProgress } from "@/lib/progress";
import type { PracticeItem } from "@/lib/practice";

interface PracticeSessionProps {
  title: string;
  items: PracticeItem[];
  onDone: () => void;
}

/**
 * Written practice: read the question, write the working, then reveal the model answer and mark it honestly.
 * A question marked "missed" goes into the review queue. The working is not saved.
 */
export default function PracticeSession({ title, items, onDone }: PracticeSessionProps) {
  const { recordAnswer } = useProgress();
  const [index, setIndex] = useState(0);
  const [working, setWorking] = useState("");
  const [revealed, setRevealed] = useState(false);
  const [gotIt, setGotIt] = useState(0);
  const [missed, setMissed] = useState(0);
  const [finished, setFinished] = useState(false);

  const item = items[index];

  function mark(correct: boolean) {
    recordAnswer(item.topicSlug, item.question.id, correct);
    if (correct) setGotIt((n) => n + 1);
    else setMissed((n) => n + 1);
    if (index + 1 >= items.length) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setWorking("");
    setRevealed(false);
  }

  if (finished) {
    return (
      <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
        <p className="text-4xl">📝</p>
        <h2 className="mt-3 text-2xl font-bold">{title}: done</h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {gotIt} got it · {missed} missed
          {missed > 0 && ". The missed questions are in your review queue."}
        </p>
        <button
          onClick={onDone}
          className="mt-6 rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-sm text-zinc-500">
        <span>
          Question {index + 1} of {items.length}
        </span>
        <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">{title}</span>
      </div>
      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-indigo-600 transition-all"
          style={{ width: `${(index / items.length) * 100}%` }}
        />
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">
          {item.topicTitle}
        </p>
        <h2 className="mb-5 text-xl font-semibold">
          <MathText text={item.question.prompt} />
        </h2>

        <label className="block">
          <span className="mb-1 block text-sm font-semibold text-zinc-600 dark:text-zinc-400">
            Your working
          </span>
          <textarea
            value={working}
            onChange={(e) => setWorking(e.target.value)}
            rows={6}
            placeholder="Write every step here before you look at the answer. It stays on this page and is not saved."
            className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
          />
        </label>

        {!revealed ? (
          <div className="mt-6 flex justify-end">
            <button
              onClick={() => setRevealed(true)}
              className="rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
            >
              Show the model answer
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/30">
              <p className="mb-1 font-semibold text-emerald-800 dark:text-emerald-200">Model answer</p>
              <p className="text-zinc-800 dark:text-zinc-200">
                <MathText text={item.question.options[item.question.correctIndex]} />
              </p>
              <p className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">
                <MathText text={item.question.explanation} />
              </p>
            </div>
            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => mark(false)}
                className="rounded-full border border-red-300 px-5 py-2.5 font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/40"
              >
                I missed it
              </button>
              <button
                onClick={() => mark(true)}
                className="rounded-full bg-emerald-600 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-500"
              >
                I got it
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 text-center">
        <button onClick={onDone} className="text-sm font-semibold text-zinc-500 hover:text-indigo-600">
          Stop here
        </button>
      </div>
    </div>
  );
}
