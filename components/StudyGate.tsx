"use client";

import { useState, type ReactNode } from "react";
import { setLocalStorageItem, useLocalStorageItem } from "@/lib/use-local-storage";

const USER_KEY = "kusoma-wana-user";
const PEOPLE_KEY = "kusoma-wana-people";
const DEFAULT_PEOPLE = ["AJ", "Joshua", "Jennifer"];

interface StudyGateProps {
  children: ReactNode;
}

function readPeople(raw: string | null): string[] {
  if (!raw) return DEFAULT_PEOPLE;
  try {
    const values: unknown = JSON.parse(raw);
    if (!Array.isArray(values)) return DEFAULT_PEOPLE;
    const people = values.filter((value): value is string => typeof value === "string");
    return [...new Set([...DEFAULT_PEOPLE, ...people])];
  } catch {
    return DEFAULT_PEOPLE;
  }
}

export default function StudyGate({ children }: StudyGateProps) {
  const user = useLocalStorageItem(USER_KEY);
  const peopleRaw = useLocalStorageItem(PEOPLE_KEY);
  const [query, setQuery] = useState("");
  const [newName, setNewName] = useState("");
  const [hasChosenPerson, setHasChosenPerson] = useState(false);
  const people = readPeople(peopleRaw);
  const filteredPeople = people.filter((person) =>
    person.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
  );

  function selectPerson(name: string) {
    setLocalStorageItem(USER_KEY, name);
    setHasChosenPerson(true);
  }

  function showPeople() {
    setLocalStorageItem(USER_KEY, null);
    setHasChosenPerson(false);
  }

  function addPerson(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newName.trim().replace(/\s+/g, " ");
    if (!name) return;
    const existing = people.find((person) => person.toLocaleLowerCase() === name.toLocaleLowerCase());
    const next = existing ? people : [...people, name];
    setLocalStorageItem(PEOPLE_KEY, JSON.stringify(next));
    setNewName("");
    selectPerson(existing ?? name);
  }

  if (user && hasChosenPerson) {
    return (
      <>
        <div className="border-b border-indigo-100 bg-indigo-50/80 dark:border-indigo-950 dark:bg-indigo-950/30">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-2 text-sm">
            <span className="text-zinc-600 dark:text-zinc-300">Studying as <strong className="text-indigo-700 dark:text-indigo-300">{user}</strong></span>
            <button onClick={showPeople} className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">People home / switch person</button>
          </div>
        </div>
        {children}
      </>
    );
  }

  return (
    <div className="mx-auto min-h-[75vh] max-w-3xl px-4 py-12">
      <section className="mx-auto max-w-xl text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-600 text-3xl text-white shadow-lg">📚</span>
        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-indigo-600">Kusoma wana</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Who&apos;s studying today?</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">Choose a person to open their study space. Progress is saved separately for each person on this device.</p>
      </section>

      <div className="mx-auto mt-8 max-w-xl">
        <label htmlFor="people-search" className="sr-only">Search people</label>
        <input id="people-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people…" className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-900" />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {filteredPeople.map((person) => (
            <button key={person} onClick={() => selectPerson(person)} className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-400 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">{person.trim().slice(0, 2).toLocaleUpperCase()}</span>
              <span className="min-w-0 flex-1 truncate font-semibold">{person}</span>
              <span aria-hidden="true" className="text-xl text-indigo-600">→</span>
            </button>
          ))}
          {filteredPeople.length === 0 && <p className="col-span-full rounded-xl bg-zinc-100 p-4 text-center text-sm text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400">No people match “{query}”. Add them below.</p>}
        </div>
      </div>

      <form onSubmit={addPerson} className="mx-auto mt-8 max-w-xl rounded-2xl border border-dashed border-indigo-300 bg-white/70 p-5 dark:border-indigo-800 dark:bg-zinc-900/60">
        <label htmlFor="new-person" className="block font-semibold">Add a person</label>
        <p className="mt-1 text-sm text-zinc-500">Create a separate study space for anyone who uses Kusoma wana.</p>
        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <input id="new-person" value={newName} onChange={(event) => setNewName(event.target.value)} maxLength={40} placeholder="Enter their name" className="min-w-0 flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950" />
          <button type="submit" disabled={!newName.trim()} className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50">Add and continue</button>
        </div>
      </form>
    </div>
  );
}
