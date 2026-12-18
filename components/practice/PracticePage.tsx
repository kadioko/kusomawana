"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FOCUS_SETS } from "@/lib/focus-sets";
import { useProgress } from "@/lib/progress";
import { dueFlashcards, itemsForTopic, reviewQueue, shuffled, type PracticeItem } from "@/lib/practice";
import { useWorkspace } from "@/lib/workspace";
import PracticeSession from "./PracticeSession";

interface ActiveSession {
  title: string;
  items: PracticeItem[];
}

const FOCUS_QUESTIONS = 10;
const CHAPTER_QUESTIONS = 5;

export default function PracticePage() {
  const { topics } = useWorkspace();
  const { progress } = useProgress();
  const [active, setActive] = useState<ActiveSession | null>(null);
  const [round, setRound] = useState(0);

  const queue = useMemo(() => reviewQueue(topics, progress), [topics, progress]);
  const dueRows = useMemo(
    () =>
      topics
        .map((topic) => ({ topic, due: dueFlashcards(topic, progress) }))
        .filter((row) => row.due > 0),
    [topics, progress],
  );
  const focusSets = useMemo(
    () =>
      FOCUS_SETS.map((set) => ({
        ...set,
        chapters: topics.filter((topic) => set.topicSlugs.includes(topic.slug)),
      })).filter((set) => set.chapters.length > 0),
    [topics],
  );

  function start(title: string, items: PracticeItem[]) {
    if (items.length === 0) return;
    setActive({ title, items });
    setRound((r) => r + 1);
  }

  if (active) {
    return (
      <div className="mx-auto max-w-2xl">
        <PracticeSession
          key={round}
          title={active.title}
          items={active.items}
          onDone={() => setActive(null)}
        />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <header>
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Practice</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">Write it, check it, own it ✍️</h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Real NECTA papers ask for written working. Write your steps before you look at the model
          answer, then mark yourself honestly. Anything you miss comes back in your review queue.
        </p>
      </header>

      {topics.length === 0 ? (
        <p className="text-zinc-600 dark:text-zinc-400">
          There are no chapters yet. Pick a person on the home page, or add topics in Settings.
        </p>
      ) : (
        <>
          <section className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold">🔁 Review queue</h2>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  {queue.length === 0
                    ? "Nothing to review. Questions you miss in quizzes or practice appear here."
                    : `${queue.length} ${queue.length === 1 ? "question" : "questions"} to review. Get one right to remove it.`}
                </p>
              </div>
              <button
                onClick={() => start("Review queue", shuffled(queue))}
                disabled={queue.length === 0}
                className="shrink-0 rounded-full bg-indigo-600 px-6 py-2.5 font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-40"
              >
                Start review
              </button>
            </div>

            {dueRows.length > 0 && (
              <div className="mt-6 border-t border-zinc-200 pt-5 dark:border-zinc-800">
                <p className="mb-3 text-sm font-semibold text-zinc-600 dark:text-zinc-400">
                  Flashcards due today
                </p>
                <ul className="space-y-2 text-sm">
                  {dueRows.map(({ topic, due }) => (
                    <li key={topic.slug} className="flex items-center justify-between gap-4">
                      <span>
                        {topic.emoji} {topic.title}
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="rounded-full bg-amber-100 px-3 py-0.5 font-semibold text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                          {due} due
                        </span>
                        <Link
                          href={`/topic/${topic.slug}/flashcards`}
                          className="font-semibold text-indigo-600 hover:underline"
                        >
                          Open
                        </Link>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {focusSets.map((set) => (
            <section
              key={set.slug}
              className="rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-900 dark:bg-amber-950/30"
            >
              <h2 className="text-lg font-bold">🎯 {set.title}</h2>
              <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{set.description}</p>
              <p className="mt-2 text-xs text-zinc-500">Source: {set.source}</p>
              <ul className="mt-4 flex flex-wrap gap-2 text-sm">
                {set.chapters.map((chapter) => (
                  <li key={chapter.slug}>
                    <Link
                      href={`/topic/${chapter.slug}/practice`}
                      className="inline-block rounded-full bg-white px-3 py-1 font-medium text-indigo-700 shadow-sm hover:bg-indigo-50 dark:bg-zinc-900 dark:text-indigo-300"
                    >
                      {chapter.emoji} {chapter.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <button
                onClick={() =>
                  start(
                    set.title,
                    shuffled(set.chapters.flatMap((chapter) => itemsForTopic(chapter))).slice(0, FOCUS_QUESTIONS),
                  )
                }
                className="mt-5 rounded-full bg-amber-500 px-6 py-2.5 font-semibold text-white transition hover:bg-amber-400"
              >
                Start {FOCUS_QUESTIONS} questions
              </button>
            </section>
          ))}

          <section>
            <h2 className="text-lg font-bold">✍️ Written practice by chapter</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Each chapter gives {CHAPTER_QUESTIONS} random questions.
            </p>
            <ul className="mt-4 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900">
              {topics.map((topic) => (
                <li key={topic.slug} className="flex items-center justify-between gap-4 px-5 py-3">
                  <span className="min-w-0 truncate">
                    {topic.emoji} {topic.title}
                  </span>
                  <button
                    onClick={() =>
                      start(topic.title, shuffled(itemsForTopic(topic)).slice(0, CHAPTER_QUESTIONS))
                    }
                    className="shrink-0 rounded-full border border-indigo-300 px-4 py-1.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-300 dark:hover:bg-indigo-950/40"
                  >
                    Write working
                  </button>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </div>
  );
}
