"use client";

import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import MathText from "@/components/MathText";
import { useWorkspace } from "@/lib/workspace";

export default function SolutionsIndex() {
  const { solutionGroups } = useWorkspace();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Worked solutions bank
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Your assignments &amp; self-tests, solved step by step 🧮
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Every problem from the course assessments worked out with the final
          answer first, then the reasoning. Study the pattern, not just the
          number — the exam uses the same questions with different data.
        </p>
      </header>

      {solutionGroups.length === 0 ? (
        <EmptyState
          title="No worked solutions yet"
          message="This study space has no worked solutions. They come with the course bank."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2">
          {solutionGroups.map((group) => (
            <Link
              key={group.slug}
              href={`/solutions/${group.slug}`}
              className="group rounded-2xl border border-zinc-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-700"
            >
              <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {group.source}
              </span>
              <h2 className="mt-3 text-lg font-semibold group-hover:text-indigo-600">
                {group.title}
              </h2>
              {group.intro && (
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  <MathText text={group.intro} />
                </p>
              )}
              <p className="mt-3 text-sm font-medium text-indigo-600">
                {group.solutions.length} worked solutions &rarr;
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
