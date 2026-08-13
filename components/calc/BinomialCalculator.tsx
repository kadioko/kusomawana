"use client";

import { useMemo, useState } from "react";
import { binomialPMF } from "@/lib/calc";
import { CalculatorCard, NumberField, ResultCard, ResultRow } from "./fields";

export default function BinomialCalculator() {
  const [nStr, setNStr] = useState("10");
  const [pStr, setPStr] = useState("0.5");
  const [xStr, setXStr] = useState("3");

  const result = useMemo(() => {
    const n = parseInt(nStr, 10);
    const p = parseFloat(pStr);
    const x = parseInt(xStr, 10);
    if (!Number.isFinite(n) || !Number.isFinite(p) || !Number.isFinite(x)) return null;
    if (n < 0 || p < 0 || p > 1 || x < 0 || x > n) return null;
    let le = 0;
    for (let k = 0; k <= x; k++) le += binomialPMF(n, p, k);
    return { exactly: binomialPMF(n, p, x), le, ge: 1 - le + binomialPMF(n, p, x) };
  }, [nStr, pStr, xStr]);

  return (
    <CalculatorCard
      title="Binomial distribution"
      emoji="🎯"
      description="n independent trials, each with success probability p. Find the probability of exactly x successes, at most x, or at least x."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <NumberField label="Trials n" value={nStr} onChange={setNStr} step="1" />
        <NumberField label="Prob. p (0–1)" value={pStr} onChange={setPStr} />
        <NumberField label="Successes x" value={xStr} onChange={setXStr} step="1" />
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
          Check your values — need n ≥ 0, 0 ≤ p ≤ 1 and 0 ≤ x ≤ n.
        </p>
      )}
    </CalculatorCard>
  );
}