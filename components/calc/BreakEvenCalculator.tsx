"use client";

import { useMemo, useState } from "react";
import { breakEven, formatTzs } from "@/lib/money";
import { CalculatorCard, NumberField, ResultCard, ResultRow } from "./fields";

export default function BreakEvenCalculator() {
  const [fixed, setFixed] = useState("200000");
  const [price, setPrice] = useState("2000");
  const [cost, setCost] = useState("1200");
  const [items, setItems] = useState("300");

  const result = useMemo(
    () => breakEven(Number(fixed), Number(price), Number(cost), Number(items)),
    [fixed, price, cost, items],
  );

  return (
    <CalculatorCard
      title="Break-even for a product"
      emoji="⚖️"
      description="How many items you must sell each month before the business stops losing money. Fixed costs stay the same whatever you sell, such as rent."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <NumberField label="Fixed costs per month (TZS)" value={fixed} onChange={setFixed} step="1000" />
        <NumberField label="Price per item (TZS)" value={price} onChange={setPrice} step="100" />
        <NumberField label="Cost per item (TZS)" value={cost} onChange={setCost} step="100" />
        <NumberField label="Items you expect to sell each month" value={items} onChange={setItems} step="1" />
      </div>
      {result ? (
        <div className="mt-4">
          <ResultCard>
            <ResultRow label="Left over from each item (before fixed costs)" value={formatTzs(result.contributionPerItem)} />
            <ResultRow label="Margin" value={`${result.marginPercent.toFixed(1)}%`} />
            <ResultRow
              label="Break-even"
              value={
                result.breakEvenItems === null
                  ? "Never: each sale does not cover its own cost"
                  : `${result.breakEvenItems} items (${formatTzs(result.breakEvenSales ?? 0)} in sales)`
              }
            />
            <ResultRow
              label="Profit (loss) at your expected sales"
              value={formatTzs(result.profit)}
            />
          </ResultCard>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          Check your numbers: the price must be above zero, and the other amounts zero or more.
        </p>
      )}
    </CalculatorCard>
  );
}
