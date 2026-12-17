"use client";

import EmptyState from "@/components/EmptyState";
import MathText from "@/components/MathText";
import PrintButton from "@/components/PrintButton";
import { useWorkspace } from "@/lib/workspace";

export default function ExamPack() {
  const { topics, formulaSheets } = useWorkspace();

  if (topics.length === 0 && formulaSheets.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <EmptyState
          title="Nothing to print yet"
          message="The exam pack collects your topics into one document. Add a topic in Settings first."
          action={{ href: "/settings", label: "Open Settings" }}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Exam pack
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight">
            The whole course in one document 📘
          </h1>
          <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
            Every topic&apos;s notes plus all the formula sheets, in print
            order. Hit the button, choose &quot;Save as PDF&quot;, and study
            offline or on paper.
          </p>
        </div>
        <PrintButton label="Save the whole pack as PDF" />
      </header>

      {topics.map((topic) => (
        <section
          key={topic.slug}
          className="mb-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
        >
          <header className="border-b border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/60">
            <h2 className="text-xl font-bold">
              {topic.emoji} {topic.title}
            </h2>
          </header>
          <div className="px-6 py-5">
            <p className="text-zinc-700 dark:text-zinc-300">
              <MathText text={topic.note.intro} />
            </p>
            {topic.note.sections.map((section) => (
              <div key={section.title} className="mt-5">
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-indigo-600">
                  {section.title}
                </h3>
                {section.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="mb-3 text-zinc-700 dark:text-zinc-300"
                  >
                    <MathText text={p} />
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      ))}

      {formulaSheets.length > 0 && (
        <>
          <h2 className="mb-4 mt-10 text-2xl font-bold">Formula sheets</h2>
          {formulaSheets.map((sheet) => (
            <section
              key={sheet.slug}
              className="mb-6 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
            >
              <header className="border-b border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/60">
                <h3 className="text-lg font-bold">
                  {sheet.emoji} {sheet.title}
                </h3>
              </header>
              <div className="px-6 py-5">
                {sheet.sections.map((section) => (
                  <div key={section.name} className="mb-4">
                    <h4 className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-600">
                      {section.name}
                    </h4>
                    <ul className="space-y-2">
                      {section.formulas.map((f, i) => (
                        <li key={i} className="text-sm text-zinc-700 dark:text-zinc-300">
                          <span className="font-semibold">{f.name}:</span>{" "}
                          <MathText text={f.formula} />
                          {f.when && (
                            <span className="text-zinc-500"> ({f.when})</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </>
      )}
    </div>
  );
}
