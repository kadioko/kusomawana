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
import { USER_KEY, progressStorageKey, useChosenThisVisit } from "@/lib/people";

function emptyProgress(): TopicProgress {
  return {
    quizBestScore: 0,
    quizAttempts: 0,
    flashcardsMastered: [],
    flashcardsReview: [],
    cardSchedule: {},
    notesOpened: false,
    lastQuizDate: null,
    quizMissed: [],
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
  /** Records one answer. A wrong answer joins the review queue; a right one leaves it. */
  recordAnswer: (slug: string, questionId: string, correct: boolean) => void;
  markNotesOpened: (slug: string) => void;
  recordFlashcard: (slug: string, cardId: string, known: boolean) => void;
  resetTopic: (slug: string) => void;
  resetAll: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const storedUser = useLocalStorageItem(USER_KEY);
  const chosen = useChosenThisVisit();
  const user = chosen ? storedUser : null;
  const storageKey = progressStorageKey(user);
  const raw = useLocalStorageItem(storageKey);

  // Progress is kept per person and reloaded when the person changes. This used to be a provider
  // keyed by the storage key, which remounted the whole app on a change of person and so threw
  // away state on the page still open (for example the Settings notice). Children stay mounted now.
  const [scoped, setScoped] = useState(() => ({
    storageKey,
    lastRaw: raw,
    progress: parseProgress(raw),
  }));
  let current = scoped;
  if (scoped.storageKey !== storageKey) {
    current = { storageKey, lastRaw: raw, progress: parseProgress(raw) };
    setScoped(current);
  } else if (raw !== scoped.lastRaw) {
    current = { ...scoped, lastRaw: raw, progress: parseProgress(raw) };
    setScoped(current);
  }
  const progress = current.progress;

  const setProgress = useCallback(
    (updater: (prev: ProgressMap) => ProgressMap) => {
      setScoped((prev) => ({ ...prev, progress: updater(prev.progress) }));
    },
    [],
  );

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
    [setProgress],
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

  const recordAnswer = useCallback(
    (slug: string, questionId: string, correct: boolean) => {
      updateTopic(slug, (p) => {
        const missed = new Set(p.quizMissed ?? []);
        if (correct) missed.delete(questionId);
        else missed.add(questionId);
        return { ...p, quizMissed: [...missed] };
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
    [setProgress],
  );

  const resetAll = useCallback(() => {
    setProgress(() => ({}));
  }, [setProgress]);

  const value = useMemo(
    () => ({
      progress,
      recordQuiz,
      recordAnswer,
      markNotesOpened,
      recordFlashcard,
      resetTopic,
      resetAll,
    }),
    [progress, recordQuiz, recordAnswer, markNotesOpened, recordFlashcard, resetTopic, resetAll],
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
