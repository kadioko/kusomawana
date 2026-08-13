"use client";

import { useMemo, useState } from "react";
import { normalCDF } from "@/lib/calc";
import { CalculatorCard, NumberField, ResultCard, ResultRow } from "./fields";

export default function NormalCalculator() {
  const [muStr, setMuStr] = useState("0");
  const [sigmaStr, setSigmaStr] = useState("1");
  const [xStr, setXStr] = useState("1.96");
  const [aStr, setAStr] = useState("0");
  const [bStr, setBStr] = useState("2");

  const result = useMemo(() => {
    const mu = parseFloat(muStr);
    const sigma = parseFloat(sigmaStr);
    const x = parseFloat(xStr);
    const a = parseFloat(aStr);
    const b = parseFloat(bStr);
    if (![mu, sigma, x, a, b].every(Number.isFinite)) return null;
    if (sigma <= 0) return null;
    const z = (x - mu) / sigma;
    const less = normalCDF(z);
    const between = normalCDF((b - mu) / sigma) - normalCDF((a - mu) / sigma);
    return { z, less, greater: 1 - less, between };
  }, [muStr, sigmaStr, xStr, aStr, bStr]);

  return (
    <CalculatorCard
      title="Normal distribution"
      emoji="🎢"
      description="Turn any observation into a z-score and get its probabilities, or the probability between two values."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <NumberField label="Mean μ" value={muStr} onChange={setMuStr} />
        <NumberField label="SD σ (>0)" value={sigmaStr} onChange={setSigmaStr} />
        <NumberField label="Value x" value={xStr} onChange={setXStr} />
        <NumberField label="From a" value={aStr} onChange={setAStr} />
        <NumberField label="To b" value={bStr} onChange={setBStr} />
      </div>
      {result ? (
        <div className="mt-4">
          <ResultCard>
            <ResultRow label="z-score" value={result.z.toFixed(4)} />
            <ResultRow label="P(X < x)" value={result.less.toFixed(4)} />
            <ResultRow label="P(X > x)" value={result.greater.toFixed(4)} />
            <ResultRow label="P(a < X < b)" value={result.between.toFixed(4)} />
          </ResultCard>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">Enter a valid σ &gt; 0 to see results.</p>
      )}
    </CalculatorCard>
  );
}