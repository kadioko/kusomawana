"use client";

import EmptyState from "@/components/EmptyState";
import MathText from "@/components/MathText";
import PrintButton from "@/components/PrintButton";
import { useWorkspace } from "@/lib/workspace";

export default function FormulaSheets() {
  const { formulaSheets } = useWorkspace();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Formula sheets
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            Everything on one page — per chapter 🧮
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
            All the formulas you need, organised by chapter. Print this and
            keep it next to you while you revise. The &quot;when&quot; notes tell
            you exactly which formula to reach for.
          </p>
        </div>
        {formulaSheets.length > 0 && <PrintButton label="Print / save as PDF" />}
      </header>

      {formulaSheets.length === 0 ? (
        <EmptyState
          title="No formula sheets yet"
          message="This study space has no formula sheets. They come with the course bank."
        />
      ) : (
        <div className="space-y-8">
          {formulaSheets.map((sheet) => (
            <section
              key={sheet.slug}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            >
              <header className="border-b border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                <h2 className="text-xl font-bold">
                  {sheet.emoji} {sheet.title}
                </h2>
              </header>
              <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {sheet.sections.map((section) => (
                  <div key={section.name} className="px-6 py-5">
                    <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-indigo-600">
                      {section.name}
                    </h3>
                    <dl className="space-y-4">
                      {section.formulas.map((f, i) => (
                        <div
                          key={i}
                          className="rounded-xl bg-zinc-50 p-4 dark:bg-zinc-950/40"
                        >
                          <dt className="text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                            {f.name}
                          </dt>
                          <dd className="mt-2 text-lg">
                            <MathText text={f.formula} />
                          </dd>
                          {f.when && (
                            <dd className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                              <span className="font-semibold">When:</span>{" "}
                              <MathText text={f.when} />
                            </dd>
                          )}
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
