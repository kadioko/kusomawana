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
import type { ProgressMap, TopicProgress } from "@/lib/types";
import {
  useLocalStorageItem,
  setLocalStorageItem,
} from "@/lib/use-local-storage";

const STORAGE_KEY = "kusoma-wana-progress";

function emptyProgress(): TopicProgress {
  return {
    quizBestScore: 0,
    quizAttempts: 0,
    flashcardsMastered: [],
    flashcardsReview: [],
    notesOpened: false,
    lastQuizDate: null,
  };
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
  const raw = useLocalStorageItem(STORAGE_KEY);
  const [progress, setProgress] = useState<ProgressMap>(() =>
    parseProgress(raw),
  );
  const [lastRaw, setLastRaw] = useState<string | null>(raw);

  if (raw !== lastRaw) {
    setLastRaw(raw);
    setProgress(parseProgress(raw));
  }

  useEffect(() => {
    setLocalStorageItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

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