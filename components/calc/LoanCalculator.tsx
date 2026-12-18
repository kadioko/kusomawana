"use client";

import { useMemo, useState } from "react";
import { formatTzs, loanCost } from "@/lib/money";
import { CalculatorCard, NumberField, ResultCard, ResultRow } from "./fields";

export default function LoanCalculator() {
  const [price, setPrice] = useState("500000");
  const [rate, setRate] = useState("20");
  const [months, setMonths] = useState("12");

  const result = useMemo(
    () => loanCost(Number(price), Number(rate), Number(months)),
    [price, rate, months],
  );

  return (
    <CalculatorCard
      title="Loan or instalment"
      emoji="🧾"
      description="What you really pay when you buy on credit. The interest is charged on the balance you still owe, and each payment pays some of both."
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <NumberField label="Price (TZS)" value={price} onChange={setPrice} step="1000" />
        <NumberField label="Interest per year (%)" value={rate} onChange={setRate} step="0.1" />
        <NumberField label="Months to repay" value={months} onChange={setMonths} step="1" />
      </div>
      {result ? (
        <div className="mt-4">
          <ResultCard>
            <ResultRow label="Monthly payment" value={formatTzs(result.monthlyPayment)} />
            <ResultRow label="Total you repay" value={formatTzs(result.totalRepaid)} />
            <ResultRow label="Extra cost over the price" value={formatTzs(result.extraCost)} />
          </ResultCard>
          <p className="mt-3 text-sm text-zinc-500">
            Compare the extra cost with saving the price first. Saving costs you nothing extra, but the item
            arrives later.
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          Check your numbers: the price must be above zero, the interest zero or more, and the months a whole
          number of at least 1.
        </p>
      )}
    </CalculatorCard>
  );
}
