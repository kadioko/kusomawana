"use client";

import type { ReactNode } from "react";
import { useLocalStorageItem, setLocalStorageItem } from "@/lib/use-local-storage";

const USER_KEY = "kusoma-wana-user";

interface StudyGateProps {
  children: ReactNode;
}

export default function StudyGate({ children }: StudyGateProps) {
  const user = useLocalStorageItem(USER_KEY);

  function enter(name: string) {
    setLocalStorageItem(USER_KEY, name);
  }

  if (!user) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md flex-col items-center justify-center px-4 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-600 text-4xl text-white shadow-lg">
          📚
        </span>
        <h1 className="mt-6 text-3xl font-bold tracking-tight">
          Karibu, kusoma wana!
        </h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Huyu ni nani anayejiandaa kufanya hiyo paper ya OIT 113?
        </p>
        <button
          onClick={() => enter("AJ")}
          className="mt-8 flex w-full max-w-xs items-center justify-between rounded-2xl border border-indigo-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-lg dark:border-indigo-800 dark:bg-zinc-900"
        >
          <span className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-600 text-lg font-bold text-white">
              AJ
            </span>
            <span>
              <span className="block text-lg font-semibold">AJ</span>
              <span className="block text-sm text-zinc-500">
                Ndiye anayesoma Probability &amp; Statistics
              </span>
            </span>
          </span>
          <span className="text-2xl text-indigo-600">→</span>
        </button>
        <p className="mt-8 text-xs text-zinc-400">
          Bofya jina lako kuingia kwenye mafunzo.
        </p>
      </div>
    );
  }

  return <>{children}</>;
}