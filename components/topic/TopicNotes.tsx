"use client";

import Link from "next/link";
import MathText from "@/components/MathText";
import MarkNotesOpened from "@/components/MarkNotesOpened";
import TopicNotFound from "@/components/topic/TopicNotFound";
import { useWorkspace } from "@/lib/workspace";

export default function TopicNotes({ slug }: { slug: string }) {
  const { getTopic } = useWorkspace();
  const topic = getTopic(slug);
  if (!topic) return <TopicNotFound />;

  const { note } = topic;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <MarkNotesOpened slug={slug} />

      <Link
        href={`/topic/${slug}`}
        className="text-sm font-medium text-indigo-600 hover:underline"
      >
        ← Back to {topic.title}
      </Link>

      <header className="mt-6">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Notes
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          {note.title}
        </h1>
        <p className="mt-3 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          <MathText text={note.intro} />
        </p>
      </header>

      <div className="mt-10 space-y-10">
        {note.sections.map((section, index) => (
          <section
            key={`${index}-${section.title}`}
            className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <h2 className="mb-4 flex items-center gap-3 text-xl font-semibold">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
                {index + 1}
              </span>
              {section.title}
            </h2>
            <div className="space-y-3">
              {section.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[15px] leading-7 text-zinc-700 dark:text-zinc-300"
                >
                  <MathText text={paragraph} />
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>

      {topic.glossary && topic.glossary.length > 0 && (
        <section className="mt-10 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-4 text-xl font-semibold">Key words</h2>
          <table className="w-full text-left text-[15px]">
            <thead className="text-xs uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="pb-2 font-semibold">English</th>
                <th className="pb-2 font-semibold">Kiswahili</th>
              </tr>
            </thead>
            <tbody>
              {topic.glossary.map((entry) => (
                <tr key={entry.term} className="border-t border-zinc-100 dark:border-zinc-800">
                  <td className="py-2 pr-4 font-medium">{entry.term}</td>
                  <td className="py-2 text-zinc-700 dark:text-zinc-300">{entry.sw}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      <div className="mt-10 flex justify-between border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <Link
          href={`/topic/${slug}/flashcards`}
          className="rounded-full bg-emerald-600 px-6 py-2.5 font-semibold text-white transition hover:bg-emerald-500"
        >
          Drill flashcards →
        </Link>
        <Link
          href={`/topic/${slug}/quiz`}
          className="rounded-full bg-rose-600 px-6 py-2.5 font-semibold text-white transition hover:bg-rose-500"
        >
          Take the quiz →
        </Link>
      </div>
    </div>
  );
}
