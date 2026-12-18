"use client";

import { useMemo, useState } from "react";
import { valueInventory, type StockMovement } from "@/lib/accounting";
import { formatTzs } from "@/lib/money";
import { CalculatorCard } from "./fields";

interface MovementLine {
  kind: "buy" | "sell";
  quantity: string;
  unitCost: string;
}

const EXAMPLE: MovementLine[] = [
  { kind: "buy", quantity: "100", unitCost: "10" },
  { kind: "buy", quantity: "50", unitCost: "12" },
  { kind: "sell", quantity: "120", unitCost: "" },
  { kind: "buy", quantity: "80", unitCost: "13" },
  { kind: "sell", quantity: "90", unitCost: "" },
];

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-sm text-zinc-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

function toMovements(lines: MovementLine[]): StockMovement[] {
  return lines.map((line) =>
    line.kind === "buy"
      ? { kind: "buy", quantity: Number(line.quantity), unitCost: Number(line.unitCost) }
      : { kind: "sell", quantity: Number(line.quantity) },
  );
}

/** Shown to the nearest shilling. */
const money = formatTzs;

export default function InventoryValuation() {
  const [lines, setLines] = useState<MovementLine[]>(EXAMPLE);
  const result = useMemo(() => valueInventory(toMovements(lines)), [lines]);

  function update(index: number, patch: Partial<MovementLine>) {
    setLines((current) => current.map((line, i) => (i === index ? { ...line, ...patch } : line)));
  }

  return (
    <CalculatorCard
      title="Inventory valuation: FIFO and AVCO"
      emoji="📦"
      description="Enter purchases (buy) and sales in the order they happened. FIFO sells the oldest stock first. AVCO sells at the average cost of the stock held at the time."
    >
      <div className="space-y-2">
        <div className="grid grid-cols-[6rem_1fr_1fr] gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
          <span>Type</span>
          <span>Quantity</span>
          <span>Cost per unit (TZS)</span>
        </div>
        {lines.map((line, index) => (
          <div key={index} className="grid grid-cols-[6rem_1fr_1fr] gap-2">
            <select
              aria-label={`Movement ${index + 1} type`}
              value={line.kind}
              onChange={(e) => update(index, { kind: e.target.value as "buy" | "sell" })}
              className={inputClass}
            >
              <option value="buy">Buy</option>
              <option value="sell">Sell</option>
            </select>
            <input
              aria-label={`Movement ${index + 1} quantity`}
              type="number"
              inputMode="decimal"
              value={line.quantity}
              onChange={(e) => update(index, { quantity: e.target.value })}
              className={inputClass}
            />
            {line.kind === "buy" ? (
              <input
                aria-label={`Movement ${index + 1} cost per unit`}
                type="number"
                inputMode="decimal"
                value={line.unitCost}
                onChange={(e) => update(index, { unitCost: e.target.value })}
                className={inputClass}
              />
            ) : (
              <span className="self-center text-sm text-zinc-400">at cost</span>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <button
          onClick={() => setLines((current) => [...current, { kind: "buy", quantity: "", unitCost: "" }])}
          className="rounded-full border border-zinc-300 px-4 py-1.5 font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Add movement
        </button>
        <button
          onClick={() => setLines((current) => current.slice(0, -1))}
          disabled={lines.length <= 1}
          className="rounded-full border border-zinc-300 px-4 py-1.5 font-semibold text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Remove last
        </button>
        <button
          onClick={() => setLines(EXAMPLE)}
          className="rounded-full border border-indigo-300 px-4 py-1.5 font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-300 dark:hover:bg-indigo-950/40"
        >
          Load example
        </button>
      </div>

      <div className="mt-5">
        {!result.ok ? (
          <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            {result.error}
          </p>
        ) : (
          <div className="space-y-3">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs uppercase tracking-wider text-zinc-500">
                  <tr>
                    <th className="pb-2 font-semibold"></th>
                    <th className="pb-2 text-right font-semibold">FIFO</th>
                    <th className="pb-2 text-right font-semibold">AVCO</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-zinc-100 dark:border-zinc-800">
                    <td className="py-2">Cost of sales</td>
                    <td className="py-2 text-right tabular-nums">{money(result.fifo.costOfSales)}</td>
                    <td className="py-2 text-right tabular-nums">{money(result.avco.costOfSales)}</td>
                  </tr>
                  <tr className="border-t border-zinc-100 dark:border-zinc-800">
                    <td className="py-2">Closing stock (units)</td>
                    <td className="py-2 text-right tabular-nums">{Math.round(result.fifo.closingQuantity * 100) / 100}</td>
                    <td className="py-2 text-right tabular-nums">{Math.round(result.avco.closingQuantity * 100) / 100}</td>
                  </tr>
                  <tr className="border-t border-zinc-100 dark:border-zinc-800">
                    <td className="py-2">Closing stock (value)</td>
                    <td className="py-2 text-right tabular-nums">{money(result.fifo.closingValue)}</td>
                    <td className="py-2 text-right tabular-nums">{money(result.avco.closingValue)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
              Check: cost of sales plus closing stock equals the cost of all stock bought, {money(result.costAvailable)}, for both methods.
            </p>
          </div>
        )}
      </div>
    </CalculatorCard>
  );
}
