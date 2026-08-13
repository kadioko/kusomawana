"use client";

import { useProgress } from "@/lib/progress";

export default function OverallProgress() {
  const { progress } = useProgress();
  const entries = Object.values(progress).filter(Boolean);

  const quizzesTaken = entries.reduce(
    (sum, p) => sum + p.quizAttempts,
    0,
  );
  const avgQuizBest =
    entries.length > 0
      ? Math.round(
          entries.reduce((sum, p) => sum + p.quizBestScore, 0) /
            entries.length,
        )
      : 0;
  const totalMastered = entries.reduce(
    (sum, p) => sum + p.flashcardsMastered.length,
    0,
  );
  const topicsStarted = entries.length;

  const stats = [
    { label: "Topics started", value: topicsStarted },
    { label: "Quizzes taken", value: quizzesTaken },
    { label: "Avg. best score", value: `${avgQuizBest}%` },
    { label: "Cards mastered", value: totalMastered },
  ];

  return (
    <div className="mb-10 grid grid-cols-2 gap-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900 sm:grid-cols-4">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <p className="text-2xl font-bold text-indigo-600">{stat.value}</p>
          <p className="mt-1 text-xs text-zinc-500">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}