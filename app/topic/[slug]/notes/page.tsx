import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopics, getTopic } from "@/content";
import MathText from "@/components/MathText";
import MarkNotesOpened from "@/components/MarkNotesOpened";

export function generateStaticParams() {
  return getTopics().map((topic) => ({ slug: topic.slug }));
}

export default async function NotesPage(props: PageProps<"/topic/[slug]/notes">) {
  const { slug } = await props.params;
  const topic = getTopic(slug);
  if (!topic) notFound();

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
            key={section.title}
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