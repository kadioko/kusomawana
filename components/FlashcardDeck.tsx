"use client";

import { useMemo, useState } from "react";
import type { Flashcard } from "@/lib/types";
import { useProgress } from "@/lib/progress";
import MathText from "./MathText";

interface FlashcardDeckProps {
  slug: string;
  cards: Flashcard[];
}

export default function FlashcardDeck({ slug, cards }: FlashcardDeckProps) {
  const { progress, recordFlashcard } = useProgress();
  const [queue, setQueue] = useState<Flashcard[]>(() => orderCards(cards, progress[slug]?.cardSchedule ?? {}));
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [seen, setSeen] = useState(0);

  const mastered = useMemo(
    () => progress[slug]?.flashcardsMastered ?? [],
    [progress, slug],
  );
  const masteredCount = cards.filter((c) => mastered.includes(c.id)).length;

  const dueCount = useMemo(() => {
    const schedule = progress[slug]?.cardSchedule ?? {};
    return cards.filter((c) => isDue(schedule[c.id])).length;
  }, [cards, progress, slug]);

  const card = queue[current];

  function advance(known: boolean) {
    recordFlashcard(slug, card.id, known);
    setSeen((s) => s + 1);
    setFlipped(false);
    if (current + 1 < queue.length) {
      setCurrent((c) => c + 1);
    } else if (queue.length > 1) {
      setQueue((q) => orderCards(q, progress[slug]?.cardSchedule ?? {}));
      setCurrent(0);
    }
  }

  function restart() {
    setQueue(orderCards(cards, progress[slug]?.cardSchedule ?? {}));
    setCurrent(0);
    setFlipped(false);
    setSeen(0);
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-sm text-zinc-500">
        <span>
          Card {current + 1} of {queue.length}
        </span>
        <span className="rounded-full bg-zinc-100 px-3 py-1 dark:bg-zinc-800">
          Mastered: {masteredCount}/{cards.length}
        </span>
        <span className="rounded-full bg-amber-100 px-3 py-1 dark:bg-amber-900/60">
          Due now: {dueCount}
        </span>
      </div>

      <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div
          className="h-full rounded-full bg-emerald-500 transition-all"
          style={{ width: `${(seen / queue.length) * 100}%` }}
        />
      </div>

      <button
        onClick={() => setFlipped((f) => !f)}
        className="relative block min-h-64 w-full rounded-2xl border border-zinc-200 bg-white p-8 text-center transition hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900"
        aria-label="Flip card"
      >
        {flipped ? (
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-emerald-600">
              Answer
            </p>
            <p className="text-xl">
              <MathText text={card.back} />
            </p>
          </div>
        ) : (
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-indigo-600">
              Question
            </p>
            <p className="text-xl">
              <MathText text={card.front} />
            </p>
            <p className="mt-6 text-sm text-zinc-400">Click to flip</p>
          </div>
        )}
      </button>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={() => advance(false)}
          className="rounded-full border border-red-300 px-5 py-2.5 font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950/40"
        >
          Needs review
        </button>
        <button
          onClick={() => advance(true)}
          className="rounded-full bg-emerald-600 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-500"
        >
          Got it
        </button>
      </div>

      {seen >= queue.length && (
        <p className="mt-6 text-center text-sm text-zinc-500">
          Completed the deck!{" "}
          <button onClick={restart} className="font-semibold text-indigo-600">
            Shuffle and go again
          </button>
        </p>
      )}
    </div>
  );
}

function shuffle<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isDue(schedule: { dueAt: string } | undefined): boolean {
  return !schedule || new Date(schedule.dueAt).getTime() <= Date.now();
}

function orderCards(
  cards: Flashcard[],
  schedule: Record<string, { dueAt: string; intervalDays: number }>,
): Flashcard[] {
  const due = cards.filter((c) => isDue(schedule[c.id]));
  const notDue = cards.filter((c) => !isDue(schedule[c.id]));
  const dueSorted = shuffle(due).sort((a, b) => {
    const ta = schedule[a.id]?.dueAt ?? "0";
    const tb = schedule[b.id]?.dueAt ?? "0";
    return ta.localeCompare(tb);
  });
  const notDueSorted = shuffle(notDue).sort((a, b) => {
    const ia = schedule[a.id]?.intervalDays ?? 0;
    const ib = schedule[b.id]?.intervalDays ?? 0;
    return ia - ib;
  });
  return [...dueSorted, ...notDueSorted];
}