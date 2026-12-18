"use client";

import { useMemo, useState } from "react";
import { reconcileBank } from "@/lib/accounting";
import { formatTzs } from "@/lib/money";
import { CalculatorCard, NumberField, ResultCard, ResultRow } from "./fields";

export default function BankReconciliation() {
  const [cashBook, setCashBook] = useState("500000");
  const [bank, setBank] = useState("480000");
  const [interest, setInterest] = useState("5000");
  const [charges, setCharges] = useState("10000");
  const [dishonoured, setDishonoured] = useState("20000");
  const [lodgements, setLodgements] = useState("0");
  const [unpresented, setUnpresented] = useState("5000");

  const result = useMemo(
    () =>
      reconcileBank({
        cashBookBalance: Number(cashBook),
        bankStatementBalance: Number(bank),
        interestCredited: Number(interest),
        bankCharges: Number(charges),
        dishonouredCheques: Number(dishonoured),
        lodgementsNotCredited: Number(lodgements),
        unpresentedCheques: Number(unpresented),
      }),
    [cashBook, bank, interest, charges, dishonoured, lodgements, unpresented],
  );

  return (
    <CalculatorCard
      title="Bank reconciliation"
      emoji="🏦"
      description="Find out why the cash book and the bank statement disagree. Adjust each one for the items the other does not show yet. The two adjusted balances must then agree."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <NumberField label="Balance per cash book (TZS)" value={cashBook} onChange={setCashBook} step="1000" />
        <NumberField label="Balance per bank statement (TZS)" value={bank} onChange={setBank} step="1000" />
      </div>

      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        In the bank statement but not yet in the cash book
      </p>
      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        <NumberField label="Interest credited (TZS)" value={interest} onChange={setInterest} step="1000" />
        <NumberField label="Bank charges (TZS)" value={charges} onChange={setCharges} step="1000" />
        <NumberField label="Dishonoured cheques (TZS)" value={dishonoured} onChange={setDishonoured} step="1000" />
      </div>

      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-zinc-500">
        In the cash book but not yet on the bank statement
      </p>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <NumberField label="Lodgements not yet credited (TZS)" value={lodgements} onChange={setLodgements} step="1000" />
        <NumberField label="Unpresented cheques (TZS)" value={unpresented} onChange={setUnpresented} step="1000" />
      </div>

      {result ? (
        <div className="mt-5 space-y-3">
          <ResultCard>
            <ResultRow label="Adjusted cash book" value={formatTzs(result.adjustedCashBook)} />
            <ResultRow label="Adjusted bank statement" value={formatTzs(result.adjustedBankStatement)} />
          </ResultCard>
          <p
            className={`rounded-xl p-4 text-sm ${
              result.reconciled
                ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                : "bg-amber-50 text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
            }`}
          >
            {result.reconciled
              ? "Reconciled: both adjusted balances agree."
              : `Not reconciled: the adjusted balances differ by ${formatTzs(Math.abs(result.difference))}. Check each item is on the right side, and that you have not missed an item.`}
          </p>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-500">
          Enter the items as positive amounts. The balances can be negative for an overdraft.
        </p>
      )}
    </CalculatorCard>
  );
}
