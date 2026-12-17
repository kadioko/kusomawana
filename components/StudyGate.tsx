"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import SettingsLink from "@/components/SettingsLink";
import {
  PEOPLE_KEY,
  USER_KEY,
  addLaterDefaults,
  choosePerson,
  leaveStudy,
  readPeople,
  useChosenThisVisit,
} from "@/lib/people";
import { useLocalStorageItem } from "@/lib/use-local-storage";

interface StudyGateProps {
  children: ReactNode;
}

export default function StudyGate({ children }: StudyGateProps) {
  const pathname = usePathname();
  const storedUser = useLocalStorageItem(USER_KEY);
  const peopleRaw = useLocalStorageItem(PEOPLE_KEY);
  const chosen = useChosenThisVisit();
  const [query, setQuery] = useState("");

  useEffect(() => {
    addLaterDefaults();
  }, []);

  // Settings is open to everyone, so the first person can be added there before anyone is chosen.
  if (pathname === "/settings") return <>{children}</>;

  if (storedUser && chosen) {
    return (
      <>
        <div className="border-b border-indigo-100 bg-indigo-50/80 dark:border-indigo-950 dark:bg-indigo-950/30">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-2 text-sm">
            <span className="text-zinc-600 dark:text-zinc-300">
              Studying as <strong className="text-indigo-700 dark:text-indigo-300">{storedUser}</strong>
            </span>
            <button
              onClick={leaveStudy}
              className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
            >
              People home / switch person
            </button>
          </div>
        </div>
        {children}
      </>
    );
  }

  const people = readPeople(peopleRaw);
  const filteredPeople = people.filter((person) =>
    person.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
  );

  return (
    <div className="mx-auto min-h-[75vh] max-w-3xl px-4 py-12">
      <div className="flex justify-end">
        <SettingsLink />
      </div>

      <section className="mx-auto max-w-xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-3xl text-white shadow-lg">📚</span>
        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-indigo-600">Kusoma wana</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Who&apos;s studying today?</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Choose a person to open their study space. Each person has their own topics and progress on this device.
        </p>
      </section>

      <div className="mx-auto mt-8 max-w-xl">
        <label htmlFor="people-search" className="sr-only">Search people</label>
        <input id="people-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people…" className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-900" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {filteredPeople.map((person) => (
            <button key={person} onClick={() => choosePerson(person)} className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{person.trim().slice(0, 2).toLocaleUpperCase()}</span>
              <span className="min-w-0 flex-1 truncate font-semibold">{person}</span>
              <span aria-hidden="true" className="text-xl text-indigo-600">→</span>
            </button>
          ))}
          {filteredPeople.length === 0 && <p className="col-span-full rounded-xl bg-zinc-100 p-4 text-center text-sm text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">No people match “{query}”.</p>}
        </div>
        <p className="mt-6 text-center text-sm text-zinc-500">
          New here? Open <span className="font-semibold">Settings</span> (the gear at the top right) to add your name.
        </p>
      </div>
    </div>
  );
}
