"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import {
  OWNER,
  PEOPLE_KEY,
  choosePerson,
  leaveStudy,
  normalizeName,
  progressStorageKey,
  readPeople,
  topicsStorageKey,
} from "@/lib/people";
import { useProgress } from "@/lib/progress";
import { EXAMPLE_TOPIC_JSON, parseTopicsJson } from "@/lib/topic-import";
import { useWorkspace } from "@/lib/workspace";
import { setLocalStorageItem, useLocalStorageItem } from "@/lib/use-local-storage";

type Notice = { kind: "ok" | "error"; text: string } | null;

const card = "rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900";
const removeButton =
  "shrink-0 rounded-lg border border-rose-200 bg-white px-3 py-1.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50 dark:border-rose-900 dark:bg-zinc-900 dark:text-rose-400";
const confirmButton =
  "shrink-0 rounded-lg bg-rose-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-rose-700";
const cancelButton =
  "shrink-0 rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800";
const primaryButton =
  "rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50";
const ghostButton =
  "rounded-xl border border-zinc-300 bg-white px-5 py-2.5 font-semibold text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800";

function Message({ notice }: { notice: Notice }) {
  if (!notice) return null;
  const color = notice.kind === "error" ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400";
  return (
    <p role={notice.kind === "error" ? "alert" : "status"} className={`mt-3 text-sm font-semibold ${color}`}>
      {notice.text}
    </p>
  );
}

export default function SettingsPage() {
  const { user, isOwner, builtInTopics, customTopics, addTopics, removeTopic } = useWorkspace();
  const { resetTopic, resetAll } = useProgress();
  const people = readPeople(useLocalStorageItem(PEOPLE_KEY));

  const [newName, setNewName] = useState("");
  const [peopleNotice, setPeopleNotice] = useState<Notice>(null);
  const [topicJson, setTopicJson] = useState("");
  const [topicNotice, setTopicNotice] = useState<Notice>(null);
  const [progressNotice, setProgressNotice] = useState<Notice>(null);
  // The person whose Remove button has been clicked once and is waiting for "Are you sure?".
  const [pendingRemoval, setPendingRemoval] = useState<string | null>(null);

  function openPerson(name: string) {
    choosePerson(name);
    setPeopleNotice({ kind: "ok", text: `Now studying as ${name}.` });
    setTopicNotice(null);
    setProgressNotice(null);
  }

  function addPerson(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = normalizeName(newName);
    if (!name) return;
    const existing = people.find((p) => p.toLocaleLowerCase() === name.toLocaleLowerCase());
    setNewName("");
    if (existing) {
      openPerson(existing);
      return;
    }
    setLocalStorageItem(PEOPLE_KEY, JSON.stringify([...people, name]));
    openPerson(name);
  }

  function removePerson(name: string) {
    if (name === OWNER) return;
    setPendingRemoval(null);
    setLocalStorageItem(PEOPLE_KEY, JSON.stringify(people.filter((p) => p !== name)));
    setLocalStorageItem(topicsStorageKey(name), null);
    setLocalStorageItem(progressStorageKey(name), null);
    if (user === name) leaveStudy();
    setPeopleNotice({ kind: "ok", text: `${name} was removed.` });
  }

  function addFromJson() {
    const result = parseTopicsJson(topicJson);
    if (!result.ok) {
      setTopicNotice({ kind: "error", text: result.error });
      return;
    }
    const error = addTopics(result.topics);
    if (error) {
      setTopicNotice({ kind: "error", text: error });
      return;
    }
    const count = result.topics.length;
    setTopicJson("");
    setTopicNotice({
      kind: "ok",
      text: `Added ${count} topic${count === 1 ? "" : "s"}. ${count === 1 ? "It" : "They"} now appear on your Topics page.`,
    });
  }

  function removeCustomTopic(slug: string, title: string) {
    if (!window.confirm(`Remove "${title}"? Its quiz scores and flashcard progress will be cleared too.`)) return;
    const error = removeTopic(slug);
    if (error) {
      setTopicNotice({ kind: "error", text: error });
      return;
    }
    resetTopic(slug);
    setTopicNotice({ kind: "ok", text: `Removed "${title}".` });
  }

  function clearProgress() {
    if (!window.confirm(`Clear all quiz scores and flashcard progress for ${user}? Topics are kept.`)) return;
    resetAll();
    setProgressNotice({ kind: "ok", text: "Progress cleared." });
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10">
      <header>
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">Settings</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">People, topics and progress</h1>
        <p className="mt-3 text-zinc-600 dark:text-zinc-400">
          Everything here is saved on this device only. Each person has their own topics and progress.
        </p>
      </header>

      <section className={card} aria-labelledby="people-heading">
        <h2 id="people-heading" className="text-xl font-bold">People</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Open a person to study or manage their topics.</p>

        <ul className="mt-4 divide-y divide-zinc-100 dark:divide-zinc-800">
          {people.map((name) => {
            const active = name === user;
            return (
              <li key={name} className="flex items-center gap-3 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                  {name.trim().slice(0, 2).toLocaleUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">
                    {name}
                    {name === OWNER && <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">Owner · OIT 113 content</span>}
                  </p>
                  {active && <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">Studying now</p>}
                  {pendingRemoval === name && (
                    <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                      This deletes {name}&apos;s topics and progress on this device. This cannot be undone.
                    </p>
                  )}
                </div>
                {!active && (
                  <button onClick={() => openPerson(name)} className={ghostButton}>
                    Open
                  </button>
                )}
                {name !== OWNER &&
                  (pendingRemoval === name ? (
                    <div className="flex shrink-0 gap-2">
                      <button onClick={() => removePerson(name)} className={confirmButton}>
                        Are you sure?
                      </button>
                      <button onClick={() => setPendingRemoval(null)} className={cancelButton}>
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button onClick={() => setPendingRemoval(name)} className={removeButton}>
                      Remove
                    </button>
                  ))}
              </li>
            );
          })}
        </ul>

        <form onSubmit={addPerson} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <label htmlFor="new-person" className="sr-only">Name of the new person</label>
          <input
            id="new-person"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            maxLength={40}
            placeholder="Add a person: enter their name"
            className="min-w-0 flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950"
          />
          <button type="submit" disabled={!normalizeName(newName)} className={primaryButton}>
            Add person
          </button>
        </form>
        <Message notice={peopleNotice} />
      </section>

      {user ? (
        <>
          <section className={card} aria-labelledby="topics-heading">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 id="topics-heading" className="text-xl font-bold">Topics for {user}</h2>
              <Link href="/" className="text-sm font-semibold text-indigo-600 hover:underline">
                Go to my topics →
              </Link>
            </div>

            {builtInTopics.length > 0 && (
              <div className="mt-4 rounded-xl bg-zinc-50 p-4 text-sm dark:bg-zinc-950/40">
                <p className="font-semibold">{isOwner ? "Built-in course topics (OIT 113)" : "Built-in topics"}</p>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">
                  {builtInTopics.map((t) => `${t.emoji} ${t.title}`).join(" · ")}
                </p>
                <p className="mt-2 text-xs text-zinc-500">These come with the app and are not removed here.</p>
              </div>
            )}

            <h3 className="mt-6 font-semibold">Your topics</h3>
            {customTopics.length === 0 ? (
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                No topics yet. Paste one below to add your first topic.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {customTopics.map((t) => (
                  <li key={t.slug} className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
                    <div className="min-w-0">
                      <p className="font-semibold">{t.emoji} {t.title}</p>
                      <p className="text-xs text-zinc-500">
                        {t.slug} · {t.note.sections.length} note sections · {t.quiz.questions.length} quiz questions · {t.flashcards.length} flashcards
                      </p>
                    </div>
                    <button onClick={() => removeCustomTopic(t.slug, t.title)} className={removeButton}>
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <h3 className="mt-8 font-semibold">Add topics</h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Paste one topic, or a list of topics, as JSON. Each topic needs a <strong>slug</strong> (lower-case words joined by
              hyphens, unique for this person), notes with at least one section, at least one quiz question and at least one
              flashcard. In a quiz question, <strong>correctIndex</strong> is the position of the right option, starting at 0.
            </p>
            <label htmlFor="topic-json" className="mt-4 block text-sm font-semibold">Topic JSON</label>
            <textarea
              id="topic-json"
              value={topicJson}
              onChange={(event) => setTopicJson(event.target.value)}
              rows={12}
              spellCheck={false}
              placeholder="Paste topic JSON here, or load the example"
              className="mt-1 w-full rounded-xl border border-zinc-200 bg-white p-3 font-mono text-xs outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950"
            />
            <div className="mt-3 flex flex-wrap gap-3">
              <button onClick={() => { setTopicJson(EXAMPLE_TOPIC_JSON); setTopicNotice(null); }} className={ghostButton}>
                Load example
              </button>
              <button onClick={addFromJson} disabled={!topicJson.trim()} className={primaryButton}>
                Add topics
              </button>
            </div>
            <Message notice={topicNotice} />
          </section>

          <section className={card} aria-labelledby="progress-heading">
            <h2 id="progress-heading" className="text-xl font-bold">Progress</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Quiz scores and flashcard ratings for {user}. Your topics are kept.
            </p>
            <button onClick={clearProgress} className={`${removeButton} mt-4`}>
              Clear my progress
            </button>
            <Message notice={progressNotice} />
          </section>
        </>
      ) : (
        <p className={`${card} text-sm text-zinc-600 dark:text-zinc-400`}>
          Open a person above to manage their topics and progress.
        </p>
      )}
    </div>
  );
}
