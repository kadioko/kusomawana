"use client";

import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import MathText from "@/components/MathText";
import { useWorkspace } from "@/lib/workspace";

export default function SolutionGroupView({ slug }: { slug: string }) {
  const { solutionGroups } = useWorkspace();
  const group = solutionGroups.find((g) => g.slug === slug);

  if (!group) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <EmptyState
          title="Solutions not found"
          message="This set of worked solutions is not in your study space."
          action={{ href: "/solutions", label: "All solutions" }}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/solutions"
        className="text-sm font-semibold text-indigo-600 hover:underline"
      >
        &larr; All solutions
      </Link>
      <header className="mt-3 mb-8">
        <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
          {group.source}
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          {group.title}
        </h1>
        {group.intro && (
          <p className="mt-2 text-zinc-600 dark:text-zinc-400">
            <MathText text={group.intro} />
          </p>
        )}
      </header>

      <div className="space-y-6">
        {group.solutions.map((solution) => (
          <article
            key={solution.id}
            className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <h2 className="mb-3 font-semibold text-zinc-800 dark:text-zinc-200">
              Question
            </h2>
            <p className="mb-5 text-zinc-700 dark:text-zinc-300">
              <MathText text={solution.question} />
            </p>
            <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/40">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
                Answer
              </p>
              <p className="mt-1 font-semibold text-emerald-800 dark:text-emerald-200">
                <MathText text={solution.answer} />
              </p>
            </div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Step by step
            </h3>
            <ol className="space-y-3">
              {solution.steps.map((step, i) => (
                <li
                  key={i}
                  className="flex gap-3 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-xs font-bold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    <MathText text={step} />
                  </span>
                </li>
              ))}
            </ol>
          </article>
        ))}
      </div>
    </div>
  );
}
