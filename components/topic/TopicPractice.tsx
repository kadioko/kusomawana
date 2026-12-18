"use client";

import Link from "next/link";
import { useState } from "react";
import PracticeSession from "@/components/practice/PracticeSession";
import TopicNotFound from "@/components/topic/TopicNotFound";
import { itemsForTopic, shuffled, type PracticeItem } from "@/lib/practice";
import type { Topic } from "@/lib/types";
import { useWorkspace } from "@/lib/workspace";

const CHAPTER_QUESTIONS = 5;

export default function TopicPractice({ slug }: { slug: string }) {
  const { getTopic } = useWorkspace();
  const [items, setItems] = useState<PracticeItem[] | null>(null);
  const [round, setRound] = useState(0);

  const topic = getTopic(slug);
  if (!topic) return <TopicNotFound />;

  function start(source: Topic) {
    setItems(shuffled(itemsForTopic(source)).slice(0, CHAPTER_QUESTIONS));
    setRound((r) => r + 1);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Link href={`/topic/${slug}`} className="text-sm font-medium text-indigo-600 hover:underline">
        ← Back to {topic.title}
      </Link>

      <header className="mt-6 mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Written practice
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">{topic.title}</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Write your working, then check the model answer and mark yourself honestly. Missed
          questions go into your review queue on the Practice page.
        </p>
      </header>

      {items && items.length > 0 ? (
        <PracticeSession
          key={round}
          title={topic.title}
          items={items}
          onDone={() => setItems(null)}
        />
      ) : (
        <div className="rounded-2xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-4xl">✍️</p>
          <p className="mt-3 text-zinc-600 dark:text-zinc-400">
            {Math.min(CHAPTER_QUESTIONS, topic.quiz.questions.length)} random questions from this chapter.
          </p>
          <button
            onClick={() => start(topic)}
            className="mt-6 rounded-full bg-indigo-600 px-8 py-3 font-semibold text-white transition hover:bg-indigo-500"
          >
            Start practice
          </button>
        </div>
      )}
    </div>
  );
}
