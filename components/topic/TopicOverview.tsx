"use client";

import Link from "next/link";
import TopicProgressBar from "@/components/TopicProgressBar";
import TopicNotFound from "@/components/topic/TopicNotFound";
import { useWorkspace } from "@/lib/workspace";

export default function TopicOverview({ slug }: { slug: string }) {
  const { getTopic } = useWorkspace();
  const topic = getTopic(slug);
  if (!topic) return <TopicNotFound />;

  const cards = [
    {
      href: `/topic/${slug}/notes`,
      emoji: "📝",
      title: "Notes",
      description: `${topic.note.sections.length} sections covering ${topic.note.title}.`,
      color: "hover:border-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40",
    },
    {
      href: `/topic/${slug}/flashcards`,
      emoji: "🃏",
      title: "Flashcards",
      description: `${topic.flashcards.length} quick-fire cards to memorise the key facts.`,
      color: "hover:border-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/40",
    },
    {
      href: `/topic/${slug}/quiz`,
      emoji: "🎯",
      title: "Quiz",
      description: `${topic.quiz.questions.length} exam-style questions to prove you know it.`,
      color: "hover:border-rose-300 hover:bg-rose-50 dark:hover:bg-rose-950/40",
    },
    {
      href: `/topic/${slug}/practice`,
      emoji: "✍️",
      title: "Written practice",
      description: "Write your working first, then check the model answer.",
      color: "hover:border-amber-300 hover:bg-amber-50 dark:hover:bg-amber-950/40",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link
        href="/"
        className="text-sm font-medium text-indigo-600 hover:underline"
      >
        ← All topics
      </Link>

      <div className="mt-6 flex items-start gap-4">
        <span className="text-5xl">{topic.emoji}</span>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{topic.title}</h1>
          <p className="mt-1 max-w-2xl text-zinc-600 dark:text-zinc-400">
            {topic.description}
          </p>
        </div>
      </div>

      <div className="mt-6 max-w-sm">
        <TopicProgressBar
          slug={topic.slug}
          flashcardTotal={topic.flashcards.length}
        />
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className={`group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 ${card.color}`}
          >
            <span className="text-3xl">{card.emoji}</span>
            <h2 className="mt-3 text-lg font-semibold">{card.title}</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {card.description}
            </p>
            <p className="mt-3 text-sm font-medium text-indigo-600">
              Start →
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
