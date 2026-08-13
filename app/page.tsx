import Link from "next/link";
import { getTopics } from "@/content";
import TopicProgressBar from "@/components/TopicProgressBar";
import OverallProgress from "@/components/OverallProgress";
import StudyGate from "@/components/StudyGate";

const difficultyStyles: Record<string, string> = {
  intro: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  intermediate:
    "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
  advanced: "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300",
};

const difficultyLabels: Record<string, string> = {
  intro: "Intro",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export default function Home() {
  const topics = getTopics();

  return (
    <StudyGate>
    <div className="mx-auto max-w-4xl px-4 py-10">
      <section className="mb-10 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          OIT 113 &middot; Probability & Statistics &middot; made for AJ
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">
          Shika panga tu. Let&apos;s pass this paper. 📚
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
          Pick a chapter, read the notes, drill the flashcards and prove it in
          the quiz. Your progress is saved on this device.
        </p>
      </section>

      <OverallProgress />

      <section className="grid gap-5 sm:grid-cols-2">
        {topics.map((topic) => (
          <Link
            key={topic.slug}
            href={`/topic/${topic.slug}`}
            className="group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-700"
          >
            <div className="flex items-start justify-between">
              <span className="text-3xl">{topic.emoji}</span>
              <span
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${difficultyStyles[topic.difficulty]}`}
              >
                {difficultyLabels[topic.difficulty]}
              </span>
            </div>
            <h2 className="mt-3 text-lg font-semibold group-hover:text-indigo-600">
              {topic.title}
            </h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              {topic.description}
            </p>
            <p className="mt-3 text-sm font-medium text-indigo-600">
              {topic.quiz.questions.length} quiz questions &middot;{" "}
              {topic.flashcards.length} flashcards &middot;{" "}
              {topic.note.sections.length} note sections
            </p>
            <TopicProgressBar
              slug={topic.slug}
              flashcardTotal={topic.flashcards.length}
            />
          </Link>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-xl font-bold">
          Power tools 🛠️
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <ToolCard
            href="/solutions"
            emoji="🧮"
            title="Worked solutions"
            description="Your assignments and self-tests solved step by step."
          />
          <ToolCard
            href="/formulas"
            emoji="📋"
            title="Formula sheets"
            description="Every formula per chapter, printable."
          />
          <ToolCard
            href="/tools"
            emoji="🧰"
            title="Calculators"
            description="Check mean, binomial, normal, correlation by hand-computing live."
          />
          <ToolCard
            href="/exam"
            emoji="🏆"
            title="Mock exam"
            description="Timed, mixed-chapter paper scored at 40% to pass."
          />
          <ToolCard
            href="/exam-pack"
            emoji="📘"
            title="Exam pack PDF"
            description="The whole course in one printable document."
          />
        </div>
      </section>
    </div>
    </StudyGate>
  );
}

function ToolCard({
  href,
  emoji,
  title,
  description,
}: {
  href: string;
  emoji: string;
  title: string;
  description: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-start gap-4 rounded-2xl border border-zinc-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-700"
    >
      <span className="text-2xl">{emoji}</span>
      <div>
        <h3 className="font-semibold group-hover:text-indigo-600">{title}</h3>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      </div>
    </Link>
  );
}