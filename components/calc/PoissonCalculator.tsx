"use client";

import { useMemo, useState } from "react";
import { poissonPMF } from "@/lib/calc";
import { CalculatorCard, NumberField, ResultCard, ResultRow } from "./fields";

export default function PoissonCalculator() {
  const [lambdaStr, setLambdaStr] = useState("3");
  const [xStr, setXStr] = useState("2");

  const result = useMemo(() => {
    const lambda = parseFloat(lambdaStr);
    const x = parseInt(xStr, 10);
    if (!Number.isFinite(lambda) || !Number.isFinite(x)) return null;
    if (lambda <= 0 || x < 0 || x > 170) return null;
    let le = 0;
    for (let k = 0; k <= x; k++) le += poissonPMF(lambda, k);
    return { exactly: poissonPMF(lambda, x), le, ge: 1 - le + poissonPMF(lambda, x) };
  }, [lambdaStr, xStr]);

  return (
    <CalculatorCard
      title="Poisson distribution"
      emoji="📞"
      description="Count of events in a fixed interval with average rate λ (e.g. calls per hour, accidents per year)."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <NumberField label="Average rate λ" value={lambdaStr} onChange={setLambdaStr} />
        <NumberField label="Count x" value={xStr} onChange={setXStr} step="1" />
      </div>
      {result ? (
        <div className="mt-4">
          <ResultCard>
            <ResultRow label="P(X = x)" value={result.exactly.toFixed(4)} />
            <ResultRow label="P(X ≤ x)" value={result.le.toFixed(4)} />
            <ResultRow label="P(X ≥ x)" value={result.ge.toFixed(4)} />
          </ResultCard>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          Need λ &gt; 0 and x ≥ 0 (keep x below about 170 to avoid overflow).
        </p>
      )}
    </CalculatorCard>
  );
}