"use client";

import { useMemo, useState } from "react";
import { regression } from "@/lib/calc";
import { CalculatorCard, NumberField, ResultCard, ResultRow } from "./fields";

export default function RegressionCalculator() {
  const [input, setInput] = useState("50,77\n75,90\n70,84\n68,61\n58,70\n49,76\n92,78\n68,80\n93,92\n65,85");
  const [predictStr, setPredictStr] = useState("60");

  const result = useMemo(() => {
    const points = input
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter((s) => s !== "")
      .map(Number);
    const pairs: Array<[number, number]> = [];
    for (let i = 0; i + 1 < points.length; i += 2) {
      pairs.push([points[i], points[i + 1]]);
    }
    return regression(pairs);
  }, [input]);

  const prediction = useMemo(() => {
    if (!result) return null;
    const x = parseFloat(predictStr);
    if (!Number.isFinite(x)) return null;
    return result.intercept + result.slope * x;
  }, [result, predictStr]);

  return (
    <CalculatorCard
      title="Correlation & regression"
      emoji="🔗"
      description="Paste x,y pairs (one pair per line: x,y). Get the correlation r and the regression line ŷ = b₀ + b₁x, then predict a value."
    >
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={5}
        placeholder="x,y pairs, one per line"
        className="w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 font-mono text-sm text-zinc-900 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100"
      />
      {result ? (
        <div className="mt-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <ResultCard>
              <ResultRow label="n (pairs)" value={result.n} />
              <ResultRow label="Mean x̄" value={result.meanX.toFixed(3)} />
              <ResultRow label="Mean ȳ" value={result.meanY.toFixed(3)} />
              <ResultRow label="Σx" value={result.sumX.toFixed(3)} />
              <ResultRow label="Σy" value={result.sumY.toFixed(3)} />
            </ResultCard>
            <ResultCard>
              <ResultRow label="Correlation r" value={result.r.toFixed(4)} />
              <ResultRow label="r² (explained %)" value={`${(result.rSquared * 100).toFixed(1)}%`} />
              <ResultRow label="Slope b₁" value={result.slope.toFixed(4)} />
              <ResultRow label="Intercept b₀" value={result.intercept.toFixed(4)} />
            </ResultCard>
          </div>
          <div className="mt-4 rounded-xl bg-indigo-50 p-4 dark:bg-indigo-950/40">
            <p className="text-center text-lg font-semibold text-indigo-800 dark:text-indigo-200">
              ŷ = {result.intercept.toFixed(3)} + {result.slope.toFixed(3)}x
            </p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <NumberField label="Predict for x =" value={predictStr} onChange={setPredictStr} />
            {prediction !== null && (
              <ResultCard>
                <ResultRow label="Predicted ŷ" value={prediction.toFixed(3)} />
              </ResultCard>
            )}
          </div>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          Enter at least two complete x,y pairs.
        </p>
      )}
    </CalculatorCard>
  );
}