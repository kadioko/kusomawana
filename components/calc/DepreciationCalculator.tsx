"use client";

import { useMemo, useState } from "react";
import { depreciationSchedule, type DepreciationMethod } from "@/lib/accounting";
import { formatTzs } from "@/lib/money";
import { CalculatorCard, NumberField } from "./fields";

const selectClass =
  "w-full rounded-xl border border-zinc-300 bg-white px-3 py-2 text-zinc-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

export default function DepreciationCalculator() {
  const [cost, setCost] = useState("1000000");
  const [residual, setResidual] = useState("100000");
  const [years, setYears] = useState("3");
  const [method, setMethod] = useState<DepreciationMethod>("straight-line");
  const [rate, setRate] = useState("20");

  const rows = useMemo(
    () =>
      depreciationSchedule({
        cost: Number(cost),
        residual: Number(residual),
        years: Number(years),
        method,
        ratePercent: Number(rate),
      }),
    [cost, residual, years, method, rate],
  );

  return (
    <CalculatorCard
      title="Depreciation schedule"
      emoji="🏭"
      description="How the cost of an asset is spread over its useful life. Straight line takes the same charge each year. Reducing balance takes a percentage of what is left each year."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <NumberField label="Cost (TZS)" value={cost} onChange={setCost} step="1000" />
        <NumberField label="Residual value (TZS)" value={residual} onChange={setResidual} step="1000" />
        <NumberField label="Useful life (years)" value={years} onChange={setYears} step="1" />
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-zinc-500">Method</span>
          <select value={method} onChange={(e) => setMethod(e.target.value as DepreciationMethod)} className={selectClass}>
            <option value="straight-line">Straight line</option>
            <option value="reducing-balance">Reducing balance</option>
          </select>
        </label>
        {method === "reducing-balance" && (
          <NumberField label="Rate per year (%)" value={rate} onChange={setRate} step="0.1" />
        )}
      </div>

      {rows ? (
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="pb-2 font-semibold">Year</th>
                <th className="pb-2 text-right font-semibold">Charge</th>
                <th className="pb-2 text-right font-semibold">Accumulated</th>
                <th className="pb-2 text-right font-semibold">Net book value</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.year} className="border-t border-zinc-100 dark:border-zinc-800">
                  <td className="py-2">{row.year}</td>
                  <td className="py-2 text-right tabular-nums">{formatTzs(row.charge)}</td>
                  <td className="py-2 text-right tabular-nums">{formatTzs(row.accumulated)}</td>
                  <td className="py-2 text-right tabular-nums">{formatTzs(row.netBookValue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm text-zinc-500">
            {method === "straight-line"
              ? "Each year's charge is (cost less residual value) divided by the useful life."
              : "Each year's charge is the rate applied to the net book value at the start of that year. The value falls but does not reach the residual value exactly, so the final figure is what is left."}
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          Check your numbers: the cost must be more than the residual value, the life a whole number from 1 to 50, and for reducing balance the rate between 0 and 100.
        </p>
      )}
    </CalculatorCard>
  );
}
