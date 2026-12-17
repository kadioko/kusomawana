"use client";

import { useProgress } from "@/lib/progress";

interface TopicProgressBarProps {
  slug: string;
  flashcardTotal: number;
}

export default function TopicProgressBar({
  slug,
  flashcardTotal,
}: TopicProgressBarProps) {
  const { progress } = useProgress();
  const p = progress[slug];

  const quizPercent = p ? p.quizBestScore : 0;
  const flashPercent =
    p && flashcardTotal > 0
      ? Math.round((p.flashcardsMastered.length / flashcardTotal) * 100)
      : 0;

  return (
    <div className="mt-4 space-y-2">
      <div>
        <div className="mb-1 flex justify-between text-xs text-zinc-500">
          <span>Quiz best</span>
          <span>{quizPercent}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all"
            style={{ width: `${quizPercent}%` }}
          />
        </div>
      </div>
      <div>
        <div className="mb-1 flex justify-between text-xs text-zinc-500">
          <span>Flashcards</span>
          <span>{flashPercent}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${flashPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}