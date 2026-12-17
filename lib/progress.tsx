"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CardSchedule, ProgressMap, TopicProgress } from "@/lib/types";
import {
  useLocalStorageItem,
  setLocalStorageItem,
} from "@/lib/use-local-storage";

const LEGACY_STORAGE_KEY = "kusoma-wana-progress";

function emptyProgress(): TopicProgress {
  return {
    quizBestScore: 0,
    quizAttempts: 0,
    flashcardsMastered: [],
    flashcardsReview: [],
    cardSchedule: {},
    notesOpened: false,
    lastQuizDate: null,
  };
}

const DAY_MS = 24 * 60 * 60 * 1000;

function scheduleAfter(cardId: string, known: boolean, existing: Record<string, CardSchedule>) {
  const current = existing[cardId];
  const now = Date.now();
  let schedule: CardSchedule;
  if (known) {
    const ease = Math.min(2.8, (current?.ease ?? 2.5) + 0.1);
    const intervalDays = Math.max(
      1,
      current ? Math.round(current.intervalDays * (current.ease ?? 2.5)) : 1,
    );
    schedule = {
      ease,
      intervalDays,
      dueAt: new Date(now + intervalDays * DAY_MS).toISOString(),
    };
  } else {
    schedule = {
      ease: Math.max(1.3, (current?.ease ?? 2.5) - 0.3),
      intervalDays: 0,
      dueAt: new Date(now).toISOString(),
    };
  }
  return { ...existing, [cardId]: schedule };
}

function parseProgress(raw: string | null): ProgressMap {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, Partial<TopicProgress>>;
    const map: ProgressMap = {};
    for (const [slug, value] of Object.entries(parsed)) {
      map[slug] = { ...emptyProgress(), ...value };
    }
    return map;
  } catch {
    return {};
  }
}

interface ProgressContextValue {
  progress: ProgressMap;
  recordQuiz: (slug: string, score: number, total: number) => void;
  markNotesOpened: (slug: string) => void;
  recordFlashcard: (slug: string, cardId: string, known: boolean) => void;
  resetTopic: (slug: string) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const user = useLocalStorageItem("kusoma-wana-user");
  const storageKey = !user || user === "AJ"
    ? LEGACY_STORAGE_KEY
    : `${LEGACY_STORAGE_KEY}:${encodeURIComponent(user.toLocaleLowerCase())}`;
  return (
    <ScopedProgressProvider key={storageKey} storageKey={storageKey} user={user}>
      {children}
    </ScopedProgressProvider>
  );
}

function ScopedProgressProvider({
  children,
  storageKey,
  user,
}: {
  children: ReactNode;
  storageKey: string;
  user: string | null;
}) {
  const raw = useLocalStorageItem(storageKey);
  const [progress, setProgress] = useState<ProgressMap>(() =>
    parseProgress(raw),
  );
  const [lastRaw, setLastRaw] = useState<string | null>(raw);

  if (raw !== lastRaw) {
    setLastRaw(raw);
    setProgress(parseProgress(raw));
  }

  useEffect(() => {
    if (!user) return;
    setLocalStorageItem(storageKey, JSON.stringify(progress));
  }, [progress, storageKey, user]);

  const updateTopic = useCallback(
    (slug: string, updater: (p: TopicProgress) => TopicProgress) => {
      setProgress((prev) => {
        const current = prev[slug] ?? emptyProgress();
        return { ...prev, [slug]: updater(current) };
      });
    },
    [],
  );

  const recordQuiz = useCallback(
    (slug: string, score: number, total: number) => {
      updateTopic(slug, (p) => {
        const percent = Math.round((score / total) * 100);
        return {
          ...p,
          quizBestScore: Math.max(p.quizBestScore, percent),
          quizAttempts: p.quizAttempts + 1,
          lastQuizDate: new Date().toISOString(),
        };
      });
    },
    [updateTopic],
  );

  const markNotesOpened = useCallback(
    (slug: string) => {
      updateTopic(slug, (p) => ({ ...p, notesOpened: true }));
    },
    [updateTopic],
  );

  const recordFlashcard = useCallback(
    (slug: string, cardId: string, known: boolean) => {
      updateTopic(slug, (p) => {
        const mastered = new Set(p.flashcardsMastered);
        const review = new Set(p.flashcardsReview);
        if (known) {
          mastered.add(cardId);
          review.delete(cardId);
        } else {
          review.add(cardId);
          mastered.delete(cardId);
        }
        return {
          ...p,
          flashcardsMastered: [...mastered],
          flashcardsReview: [...review],
          cardSchedule: scheduleAfter(cardId, known, p.cardSchedule),
        };
      });
    },
    [updateTopic],
  );

  const resetTopic = useCallback(
    (slug: string) => {
      setProgress((prev) => ({ ...prev, [slug]: emptyProgress() }));
    },
    [],
  );

  const value = useMemo(
    () => ({
      progress,
      recordQuiz,
      markNotesOpened,
      recordFlashcard,
      resetTopic,
    }),
    [progress, recordQuiz, markNotesOpened, recordFlashcard, resetTopic],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
