import Link from "next/link";
import { notFound } from "next/navigation";
import { getTopics, getTopic } from "@/content";
import QuizRunner from "@/components/QuizRunner";

export function generateStaticParams() {
  return getTopics().map((topic) => ({ slug: topic.slug }));
}

export default async function QuizPage(props: PageProps<"/topic/[slug]/quiz">) {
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
        <p className="text-sm font-semibold uppercase tracking-widest text-rose-600">
          Quiz
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          {topic.quiz.title}
        </h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">
          {topic.quiz.description}
        </p>
      </header>

      <QuizRunner slug={slug} quiz={topic.quiz} />
    </div>
  );
}