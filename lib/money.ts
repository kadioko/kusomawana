/** Money helpers for the Tools page. All amounts are in Tanzanian shillings (TZS). */

const MAX_MONTHS = 1200;

const tzs = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function formatTzs(amount: number): string {
  return `TZS ${tzs.format(Math.round(amount))}`;
}

export interface SavingsResult {
  months: number;
  paidIn: number;
  interest: number;
}

/**
 * Months until savings reach the goal. Each month the balance earns interest (annual rate divided by 12),
 * and the monthly saving is added at the end of the month. Returns null if the goal is not reached within 100 years.
 */
export function monthsToSavingsGoal(
  goal: number,
  startingSavings: number,
  monthlySaving: number,
  annualRatePercent: number,
): SavingsResult | null {
  const inputs = [goal, startingSavings, monthlySaving, annualRatePercent];
  if (!inputs.every(Number.isFinite)) return null;
  if (goal <= 0 || startingSavings < 0 || monthlySaving < 0 || annualRatePercent < 0) return null;
  if (startingSavings >= goal) return { months: 0, paidIn: 0, interest: 0 };

  const monthlyRate = annualRatePercent / 100 / 12;
  let balance = startingSavings;
  for (let month = 1; month <= MAX_MONTHS; month++) {
    balance = balance * (1 + monthlyRate) + monthlySaving;
    if (balance >= goal) {
      const paidIn = startingSavings + monthlySaving * month;
      return { months: month, paidIn, interest: balance - paidIn };
    }
  }
  return null;
}

export interface LoanResult {
  monthlyPayment: number;
  totalRepaid: number;
  extraCost: number;
}

/**
 * Repayments on a loan at a yearly rate on the balance still owed (reducing balance), repaid in equal monthly payments.
 * The extra cost is what the borrower pays on top of the price.
 */
export function loanCost(price: number, annualRatePercent: number, months: number): LoanResult | null {
  const inputs = [price, annualRatePercent, months];
  if (!inputs.every(Number.isFinite)) return null;
  if (price <= 0 || annualRatePercent < 0 || months < 1 || !Number.isInteger(months)) return null;

  const monthlyRate = annualRatePercent / 100 / 12;
  const monthlyPayment =
    monthlyRate === 0
      ? price / months
      : (price * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
  const totalRepaid = monthlyPayment * months;
  return { monthlyPayment, totalRepaid, extraCost: totalRepaid - price };
}

export interface BreakEvenResult {
  contributionPerItem: number;
  marginPercent: number;
  /** Items to sell in a month to cover the fixed costs. Null when each sale does not cover its own cost. */
  breakEvenItems: number | null;
  breakEvenSales: number | null;
  /** Profit (or loss, if negative) for the expected number of items in a month. */
  profit: number;
}

/**
 * Break-even for one product. Each item adds (price - cost per item) towards the fixed costs.
 */
export function breakEven(
  fixedCostsPerMonth: number,
  pricePerItem: number,
  costPerItem: number,
  expectedItems: number,
): BreakEvenResult | null {
  const inputs = [fixedCostsPerMonth, pricePerItem, costPerItem, expectedItems];
  if (!inputs.every(Number.isFinite)) return null;
  if (fixedCostsPerMonth < 0 || pricePerItem <= 0 || costPerItem < 0 || expectedItems < 0) return null;

  const contributionPerItem = pricePerItem - costPerItem;
  const marginPercent = (contributionPerItem / pricePerItem) * 100;
  const breakEvenItems =
    contributionPerItem > 0 ? Math.ceil(fixedCostsPerMonth / contributionPerItem) : null;
  return {
    contributionPerItem,
    marginPercent,
    breakEvenItems,
    breakEvenSales: breakEvenItems === null ? null : breakEvenItems * pricePerItem,
    profit: expectedItems * contributionPerItem - fixedCostsPerMonth,
  };
}
