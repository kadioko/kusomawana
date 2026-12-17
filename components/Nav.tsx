"use client";

import Link from "next/link";
import SettingsLink from "@/components/SettingsLink";
import { useWorkspace } from "@/lib/workspace";

const linkClass = "transition hover:text-indigo-600";

export default function Nav() {
  const { topics, solutionGroups, formulaSheets } = useWorkspace();

  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            📚
          </span>
          <span>
            Kusoma <span className="text-indigo-600">wana</span>
          </span>
        </Link>
        <nav className="flex items-center gap-3 text-sm text-zinc-600 sm:gap-4 dark:text-zinc-400">
          <Link href="/" className={linkClass}>
            Topics
          </Link>
          {solutionGroups.length > 0 && (
            <Link href="/solutions" className={linkClass}>
              Solutions
            </Link>
          )}
          {formulaSheets.length > 0 && (
            <Link href="/formulas" className={linkClass}>
              Formulas
            </Link>
          )}
          <Link href="/tools" className={linkClass}>
            Tools
          </Link>
          {topics.length > 0 && (
            <Link href="/exam" className={linkClass}>
              Exam
            </Link>
          )}
          <SettingsLink />
        </nav>
      </div>
    </header>
  );
}
