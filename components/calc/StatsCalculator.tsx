"use client";

import { useMemo, useState } from "react";
import { descriptiveStats } from "@/lib/calc";
import {
  CalculatorCard,
  ResultCard,
  ResultRow,
} from "./fields";

export default function StatsCalculator() {
  const [input, setInput] = useState("");
  const stats = useMemo(() => {
    const values = input
      .split(/[\s,;]+/)
      .map((s) => s.trim())
      .filter((s) => s !== "")
      .map(Number)
      .filter((n) => Number.isFinite(n));
    return descriptiveStats(values);
  }, [input]);

  return (
    <CalculatorCard
      title="Descriptive statistics"
      emoji="📊"
      description="Type or paste your data (separate numbers with spaces, commas or new lines). Get mean, median, mode, variance and standard deviation instantly."
    >
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="e.g. 10 12 11 11 18 14 37 15 27 21"
        rows={4}
        className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 font-mono text-sm text-zinc-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
      />
      {stats ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <ResultCard>
            <ResultRow label="n" value={stats.n} />
            <ResultRow label="Sum Σx" value={stats.sum.toFixed(3)} />
            <ResultRow label="Mean x̄" value={stats.mean.toFixed(3)} />
            <ResultRow label="Median" value={stats.median.toFixed(3)} />
            <ResultRow
              label="Mode"
              value={
                stats.mode.length
                  ? stats.mode.map((m) => m.toFixed(3)).join(", ")
                  : "none"
              }
            />
          </ResultCard>
          <ResultCard>
            <ResultRow label="Min" value={stats.min.toFixed(3)} />
            <ResultRow label="Max" value={stats.max.toFixed(3)} />
            <ResultRow label="Range" value={stats.range.toFixed(3)} />
            <ResultRow label="Sample variance s²" value={stats.sampleVariance.toFixed(3)} />
            <ResultRow label="Sample SD s" value={stats.sampleSD.toFixed(3)} />
          </ResultCard>
          <ResultCard>
            <ResultRow label="Population variance σ²" value={stats.populationVariance.toFixed(3)} />
            <ResultRow label="Population SD σ" value={stats.populationSD.toFixed(3)} />
            <ResultRow label="Q1" value={stats.q1.toFixed(3)} />
            <ResultRow label="Q3" value={stats.q3.toFixed(3)} />
            <ResultRow label="IQR" value={stats.iqr.toFixed(3)} />
          </ResultCard>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">Enter some numbers to see the results.</p>
      )}
    </CalculatorCard>
  );
}