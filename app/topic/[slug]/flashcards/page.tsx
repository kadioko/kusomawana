import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopics, getTopic } from "@/content";
import FlashcardDeck from "@/components/FlashcardDeck";

export function generateStaticParams() {
  return getTopics().map((topic) => ({ slug: topic.slug }));
}

export default async function FlashcardsPage(
  props: PageProps<"/topic/[slug]/flashcards">,
) {
  const { slug } = await props.params;
  const topic = getTopic(slug);
  if (!topic) notFound();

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