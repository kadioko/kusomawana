/** A ledger self-check: each line is one side of a journal entry, with an amount on the debit or the credit side. */
export interface LedgerLine {
  account: string;
  debit: number;
  credit: number;
}

export interface TrialRow {
  account: string;
  debit: number;
  credit: number;
}

export interface TrialBalanceResult {
  rows: TrialRow[];
  totalDebits: number;
  totalCredits: number;
  /** Debits minus credits across all lines. Zero when the entries balance. */
  difference: number;
  balanced: boolean;
  /** Lines that have an amount but no account name, so they cannot be placed in the trial balance. */
  unnamedLines: number;
}

const EPSILON = 0.005;

/** Groups the lines by account and works out each account's balance and the trial balance totals. */
export function trialBalance(lines: LedgerLine[]): TrialBalanceResult {
  const accounts = new Map<string, { name: string; net: number }>();
  let totalDebits = 0;
  let totalCredits = 0;
  let unnamedLines = 0;

  for (const line of lines) {
    const debit = Number.isFinite(line.debit) ? line.debit : 0;
    const credit = Number.isFinite(line.credit) ? line.credit : 0;
    totalDebits += debit;
    totalCredits += credit;

    const name = line.account.trim().replace(/\s+/g, " ");
    if (!name) {
      if (debit !== 0 || credit !== 0) unnamedLines += 1;
      continue;
    }
    const key = name.toLocaleLowerCase();
    const entry = accounts.get(key) ?? { name, net: 0 };
    entry.net += debit - credit;
    accounts.set(key, entry);
  }

  const rows: TrialRow[] = [...accounts.values()].map((entry) => ({
    account: entry.name,
    debit: entry.net > 0 ? entry.net : 0,
    credit: entry.net < 0 ? -entry.net : 0,
  }));

  const difference = totalDebits - totalCredits;
  return {
    rows,
    totalDebits,
    totalCredits,
    difference,
    // A line with no account cannot be placed in the trial balance, so the check cannot pass until it is named.
    balanced: Math.abs(difference) < EPSILON && unnamedLines === 0,
    unnamedLines,
  };
}
