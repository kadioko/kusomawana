"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { getTopics } from "@/content";
import { getPersonTopics } from "@/content/people";
import { formulaSheets as builtInFormulaSheets } from "@/content/formulas";
import { solutionGroups as builtInSolutionGroups } from "@/content/solutions";
import { OWNER, USER_KEY, topicsStorageKey, useChosenThisVisit } from "@/lib/people";
import { validateTopic } from "@/lib/topic-import";
import type { FormulaSheet, SolutionGroup, Topic } from "@/lib/types";
import { setLocalStorageItem, useLocalStorageItem } from "@/lib/use-local-storage";

/**
 * The study space of the person who is signed in.
 *
 * - The owner (Kadioko) gets the built-in OIT 113 topics, solutions and formula sheets.
 * - Joshua and Jennifer get their built-in topics (content/people).
 * - Everyone else starts blank and adds their own topics in Settings. Those topics are
 *   saved on this device under that person's name.
 */
export interface Workspace {
  /** The active person, or null when nobody is chosen. */
  user: string | null;
  isOwner: boolean;
  builtInTopics: Topic[];
  customTopics: Topic[];
  topics: Topic[];
  solutionGroups: SolutionGroup[];
  formulaSheets: FormulaSheet[];
  getTopic: (slug: string) => Topic | undefined;
  /** Adds topics to the active person. Returns an error message, or null when saved. */
  addTopics: (incoming: Topic[]) => string | null;
  /** Removes one of the person's own topics. Built-in topics cannot be removed. */
  removeTopic: (slug: string) => string | null;
}

const WorkspaceContext = createContext<Workspace | null>(null);

// Stable empty lists, so memoised values do not change on every render.
const NO_SOLUTIONS: SolutionGroup[] = [];
const NO_FORMULAS: FormulaSheet[] = [];

function parseStoredTopics(raw: string | null): Topic[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    const topics: Topic[] = [];
    for (const item of data) {
      try {
        topics.push(validateTopic(item));
      } catch {
        // Skip an entry that no longer validates rather than breaking the whole space.
      }
    }
    return topics;
  } catch {
    return [];
  }
}

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const storedUser = useLocalStorageItem(USER_KEY);
  const chosen = useChosenThisVisit();
  const user = chosen ? storedUser : null;

  const raw = useLocalStorageItem(topicsStorageKey(user ?? ""));
  const customTopics = useMemo(() => (user ? parseStoredTopics(raw) : []), [user, raw]);

  const isOwner = user === OWNER;
  const builtInTopics = useMemo(
    () => (isOwner ? [...getTopics(), ...getPersonTopics(user)] : getPersonTopics(user)),
    [isOwner, user],
  );
  const topics = useMemo(
    () => (user ? [...builtInTopics, ...customTopics] : []),
    [user, builtInTopics, customTopics],
  );
  const solutionGroups = isOwner ? builtInSolutionGroups : NO_SOLUTIONS;
  const formulaSheets = isOwner ? builtInFormulaSheets : NO_FORMULAS;

  const getTopic = useCallback(
    (slug: string) => topics.find((topic) => topic.slug === slug),
    [topics],
  );

  const addTopics = useCallback(
    (incoming: Topic[]): string | null => {
      if (!user) return "Choose a person first.";
      const taken = new Set(topics.map((topic) => topic.slug));
      for (const topic of incoming) {
        if (taken.has(topic.slug)) {
          return `A topic with the slug "${topic.slug}" already exists in this study space. Change its slug and try again.`;
        }
      }
      setLocalStorageItem(topicsStorageKey(user), JSON.stringify([...customTopics, ...incoming]));
      return null;
    },
    [user, topics, customTopics],
  );

  const removeTopic = useCallback(
    (slug: string): string | null => {
      if (!user) return "Choose a person first.";
      if (builtInTopics.some((topic) => topic.slug === slug)) {
        return "Built-in topics cannot be removed.";
      }
      const remaining = customTopics.filter((topic) => topic.slug !== slug);
      setLocalStorageItem(topicsStorageKey(user), JSON.stringify(remaining));
      return null;
    },
    [user, builtInTopics, customTopics],
  );

  const value = useMemo<Workspace>(
    () => ({
      user,
      isOwner,
      builtInTopics,
      customTopics,
      topics,
      solutionGroups,
      formulaSheets,
      getTopic,
      addTopics,
      removeTopic,
    }),
    [user, isOwner, builtInTopics, customTopics, topics, solutionGroups, formulaSheets, getTopic, addTopics, removeTopic],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace(): Workspace {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) throw new Error("useWorkspace must be used within WorkspaceProvider");
  return ctx;
}
