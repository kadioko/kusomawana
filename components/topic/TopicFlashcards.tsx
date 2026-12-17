"use client";

import Link from "next/link";
import FlashcardDeck from "@/components/FlashcardDeck";
import TopicNotFound from "@/components/topic/TopicNotFound";
import { useWorkspace } from "@/lib/workspace";

export default function TopicFlashcards({ slug }: { slug: string }) {
  const { getTopic } = useWorkspace();
  const topic = getTopic(slug);
  if (!topic) return <TopicNotFound />;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <Link
        href={`/topic/${slug}`}
        className="text-sm font-medium text-indigo-600 hover:underline"
      >
        ← Back to {topic.title}
      </Link>

      <header className="mt-6 mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-600">
          Flashcards
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          {topic.title} — drills
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          Flip each card, say the answer out loud, then grade yourself honestly.
          Mark what you don&apos;t know for review.
        </p>
      </header>

      <FlashcardDeck slug={slug} cards={topic.flashcards} />
    </div>
  );
}
