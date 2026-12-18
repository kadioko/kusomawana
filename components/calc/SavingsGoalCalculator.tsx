"use client";

import { useMemo, useState } from "react";
import { formatTzs, monthsToSavingsGoal } from "@/lib/money";
import { CalculatorCard, NumberField, ResultCard, ResultRow } from "./fields";

function describeMonths(months: number): string {
  if (months === 0) return "Already there";
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years > 0) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (rest > 0 || years === 0) parts.push(`${rest} ${rest === 1 ? "month" : "months"}`);
  return `${months} months (${parts.join(" ")})`;
}

export default function SavingsGoalCalculator() {
  const [goal, setGoal] = useState("1000000");
  const [saved, setSaved] = useState("0");
  const [monthly, setMonthly] = useState("100000");
  const [rate, setRate] = useState("0");

  const result = useMemo(
    () => monthsToSavingsGoal(Number(goal), Number(saved), Number(monthly), Number(rate)),
    [goal, saved, monthly, rate],
  );

  return (
    <CalculatorCard
      title="Savings goal"
      emoji="🐖"
      description="How long until your savings reach a goal. Interest is added each month, and the monthly saving goes in at the end of the month."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <NumberField label="Goal (TZS)" value={goal} onChange={setGoal} step="1000" />
        <NumberField label="Saved already (TZS)" value={saved} onChange={setSaved} step="1000" />
        <NumberField label="Saved each month (TZS)" value={monthly} onChange={setMonthly} step="1000" />
        <NumberField label="Interest per year (%)" value={rate} onChange={setRate} step="0.1" />
      </div>
      {result ? (
        <div className="mt-4">
          <ResultCard>
            <ResultRow label="Time to reach the goal" value={describeMonths(result.months)} />
            <ResultRow label="You put in" value={formatTzs(result.paidIn)} />
            <ResultRow label="Interest earned" value={formatTzs(result.interest)} />
          </ResultCard>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          Check your numbers: the goal must be above zero, and the other amounts zero or more. If the goal
          is not reached in 100 years, save more each month.
        </p>
      )}
    </CalculatorCard>
  );
}
