"use client";

import { useMemo, useState } from "react";
import { formatTzs } from "@/lib/money";
import { trialBalance, type LedgerLine } from "@/lib/ledger";
import { CalculatorCard } from "./fields";

interface InputLine {
  account: string;
  debit: string;
  credit: string;
}

const EXAMPLE: InputLine[] = [
  { account: "Cash", debit: "500000", credit: "" },
  { account: "Capital", debit: "", credit: "500000" },
  { account: "Equipment", debit: "200000", credit: "" },
  { account: "Cash", debit: "", credit: "200000" },
  { account: "Cash", debit: "150000", credit: "" },
  { account: "Sales", debit: "", credit: "150000" },
  { account: "Rent", debit: "50000", credit: "" },
  { account: "Cash", debit: "", credit: "50000" },
];

const BLANK: InputLine = { account: "", debit: "", credit: "" };

function toLedgerLines(lines: InputLine[]): LedgerLine[] {
  return lines.map((line) => ({
    account: line.account,
    debit: Number(line.debit) || 0,
    credit: Number(line.credit) || 0,
  }));
}

const inputClass =
  "w-full rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-sm text-zinc-900 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100";

export default function LedgerChecker() {
  const [lines, setLines] = useState<InputLine[]>(EXAMPLE);

  const result = useMemo(() => trialBalance(toLedgerLines(lines)), [lines]);

  function update(index: number, field: keyof InputLine, value: string) {
    setLines((current) =>
      current.map((line, i) => (i === index ? { ...line, [field]: value } : line)),
    );
  }

  return (
    <CalculatorCard
      title="Ledger and trial balance checker"
      emoji="📒"
      description="Enter each side of your journal entries: the account, and the amount on the debit or the credit side. The checker totals both sides and builds the trial balance. Try the example first, then enter your own."
    >
      <div className="space-y-2">
        <div className="grid grid-cols-[1fr_7rem_7rem] gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
          <span>Account</span>
          <span>Debit (TZS)</span>
          <span>Credit (TZS)</span>
        </div>
        {lines.map((line, index) => (
          <div key={index} className="grid grid-cols-[1fr_7rem_7rem] gap-2">
            <input
              aria-label={`Line ${index + 1} account`}
              value={line.account}
              onChange={(e) => update(index, "account", e.target.value)}
              className={inputClass}
            />
            <input
              aria-label={`Line ${index + 1} debit`}
              type="number"
              inputMode="decimal"
              value={line.debit}
              onChange={(e) => update(index, "debit", e.target.value)}
              className={inputClass}
            />
            <input
              aria-label={`Line ${index + 1} credit`}
              type="number"
              inputMode="decimal"
              value={line.credit}
              onChange={(e) => update(index, "credit", e.target.value)}
              className={inputClass}
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <button
          onClick={() => setLines((current) => [...current, { ...BLANK }])}
          className="rounded-full border border-zinc-300 px-4 py-1.5 font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Add line
        </button>
        <button
          onClick={() => setLines((current) => current.slice(0, -1))}
          disabled={lines.length <= 1}
          className="rounded-full border border-zinc-300 px-4 py-1.5 font-semibold text-zinc-700 hover:bg-zinc-100 disabled:opacity-40 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Remove last line
        </button>
        <button
          onClick={() => setLines(EXAMPLE)}
          className="rounded-full border border-indigo-300 px-4 py-1.5 font-semibold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-300 dark:hover:bg-indigo-950/40"
        >
          Load example
        </button>
        <button
          onClick={() => setLines([{ ...BLANK }])}
          className="rounded-full border border-zinc-300 px-4 py-1.5 font-semibold text-zinc-700 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
        >
          Clear
        </button>
      </div>

      <div
        className={`mt-5 rounded-xl p-4 text-sm ${
          result.balanced
            ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
            : "bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
        }`}
      >
        <p className="font-semibold">
          {result.unnamedLines > 0
            ? `${result.unnamedLines} ${result.unnamedLines === 1 ? "line has an amount" : "lines have amounts"} but no account name. Name the account before the check can pass.`
            : result.balanced
              ? "Balanced: total debits equal total credits."
              : `Not balanced: debits and credits differ by ${formatTzs(Math.abs(result.difference))}.`}
        </p>
        <p className="mt-1">
          Debits {formatTzs(result.totalDebits)} · Credits {formatTzs(result.totalCredits)}
        </p>
        {result.unnamedLines === 0 && !result.balanced && (
          <p className="mt-2">Look for a missing amount, or an amount entered on the wrong side.</p>
        )}
      </div>

      {result.rows.length > 0 && (
        <div className="mt-5 overflow-x-auto">
          <h3 className="mb-2 font-semibold">Trial balance</h3>
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-zinc-500">
              <tr>
                <th className="pb-2 font-semibold">Account</th>
                <th className="pb-2 text-right font-semibold">Debit balance</th>
                <th className="pb-2 text-right font-semibold">Credit balance</th>
              </tr>
            </thead>
            <tbody>
              {result.rows.map((row) => (
                <tr key={row.account} className="border-t border-zinc-100 dark:border-zinc-800">
                  <td className="py-2">{row.account}</td>
                  <td className="py-2 text-right tabular-nums">{row.debit > 0 ? formatTzs(row.debit) : "–"}</td>
                  <td className="py-2 text-right tabular-nums">{row.credit > 0 ? formatTzs(row.credit) : "–"}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-zinc-300 font-semibold dark:border-zinc-700">
                <td className="py-2">Totals</td>
                <td className="py-2 text-right tabular-nums">{formatTzs(result.rows.reduce((n, r) => n + r.debit, 0))}</td>
                <td className="py-2 text-right tabular-nums">{formatTzs(result.rows.reduce((n, r) => n + r.credit, 0))}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </CalculatorCard>
  );
}
