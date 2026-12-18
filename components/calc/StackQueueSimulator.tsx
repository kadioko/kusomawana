"use client";

import { useState } from "react";
import { addItem, removeItem, type Collection } from "@/lib/structures";
import { CalculatorCard } from "./fields";

const EMPTY: Collection = { kind: "stack", items: [] };

export default function StackQueueSimulator() {
  const [collection, setCollection] = useState<Collection>(EMPTY);
  const [value, setValue] = useState("");
  const [message, setMessage] = useState("");

  const isStack = collection.kind === "stack";
  const addLabel = isStack ? "Push" : "Enqueue";
  const removeLabel = isStack ? "Pop" : "Dequeue";

  function setKind(kind: Collection["kind"]) {
    setCollection({ kind, items: [] });
    setValue("");
    setMessage(kind === "stack" ? "A stack: the last item in is the first item out." : "A queue: the first item in is the first item out.");
  }

  function add() {
    const trimmed = value.trim();
    if (!trimmed) return;
    setCollection((c) => addItem(c, trimmed));
    setMessage(`${addLabel === "Push" ? "Pushed" : "Enqueued"} ${trimmed}.`);
    setValue("");
  }

  function remove() {
    const result = removeItem(collection);
    setCollection(result.collection);
    setMessage(
      result.removed === null
        ? `Nothing to ${removeLabel.toLowerCase()}: it is empty.`
        : `${removeLabel === "Pop" ? "Popped" : "Dequeued"} ${result.removed}.`,
    );
  }

  const top = collection.items[collection.items.length - 1];
  const front = collection.items[0];

  return (
    <CalculatorCard
      title="Stack and queue"
      emoji="🥞"
      description="Add and remove items to see how each structure behaves. A stack works from the top, and a queue works from the front."
    >
      <div className="mb-4 flex flex-wrap gap-2 text-sm">
        {(["stack", "queue"] as const).map((kind) => (
          <button
            key={kind}
            onClick={() => setKind(kind)}
            className={`rounded-full px-4 py-1.5 font-semibold transition ${
              collection.kind === kind
                ? "bg-indigo-600 text-white"
                : "border border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`}
          >
            {kind === "stack" ? "Stack" : "Queue"}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          aria-label="Value to add"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") add();
          }}
          placeholder="A value, such as 7 or Ada"
          className="flex-1 rounded-xl border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
        />
        <div className="flex gap-2">
          <button
            onClick={add}
            disabled={!value.trim()}
            className="rounded-full bg-indigo-600 px-5 py-2 font-semibold text-white transition hover:bg-indigo-500 disabled:opacity-40"
          >
            {addLabel}
          </button>
          <button
            onClick={remove}
            className="rounded-full border border-zinc-300 px-5 py-2 font-semibold text-zinc-700 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            {removeLabel}
          </button>
          <button
            onClick={() => {
              setCollection({ kind: collection.kind, items: [] });
              setMessage("Cleared.");
            }}
            className="rounded-full px-3 py-2 text-sm font-semibold text-zinc-500 hover:text-indigo-600"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-zinc-50 p-5 dark:bg-zinc-950/40">
        {collection.items.length === 0 ? (
          <p className="text-sm text-zinc-500">Empty. Add a value to start.</p>
        ) : isStack ? (
          <ol className="flex flex-col-reverse gap-2">
            {collection.items.map((item, index) => (
              <li
                key={`${index}-${item}`}
                className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-4 py-2 font-mono text-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span>{item}</span>
                {item === top && index === collection.items.length - 1 && (
                  <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">top</span>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {collection.items.map((item, index) => (
                <span
                  key={`${index}-${item}`}
                  className={`rounded-lg border px-4 py-2 font-mono text-sm ${
                    index === 0
                      ? "border-indigo-400 bg-indigo-50 dark:bg-indigo-950/40"
                      : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900"
                  }`}
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-3 text-xs text-zinc-500">
              Front: {front} · Back: {collection.items[collection.items.length - 1]}
            </p>
          </div>
        )}
      </div>

      {message && <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{message}</p>}
    </CalculatorCard>
  );
}
