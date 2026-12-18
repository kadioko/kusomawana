/** Accounting workings for the Tools page. Amounts are in Tanzanian shillings (TZS). */

// ---------------------------------------------------------------------------
// Depreciation
// ---------------------------------------------------------------------------

export type DepreciationMethod = "straight-line" | "reducing-balance";

export interface DepreciationInput {
  cost: number;
  residual: number;
  years: number;
  method: DepreciationMethod;
  /** Used only for the reducing balance method: the percentage written off each year. */
  ratePercent: number;
}

export interface DepreciationRow {
  year: number;
  charge: number;
  accumulated: number;
  netBookValue: number;
}

/** The charge for each year, the accumulated depreciation and the net book value at the end of each year. */
export function depreciationSchedule(input: DepreciationInput): DepreciationRow[] | null {
  const { cost, residual, years, method, ratePercent } = input;
  if (![cost, residual, years].every(Number.isFinite)) return null;
  if (cost <= 0 || residual < 0 || residual >= cost) return null;
  if (!Number.isInteger(years) || years < 1 || years > 50) return null;
  if (method === "reducing-balance" && !(ratePercent > 0 && ratePercent < 100)) return null;

  const rows: DepreciationRow[] = [];
  const yearlyStraightLine = (cost - residual) / years;
  let netBookValue = cost;
  let accumulated = 0;
  for (let year = 1; year <= years; year++) {
    const charge =
      method === "straight-line" ? yearlyStraightLine : netBookValue * (ratePercent / 100);
    accumulated += charge;
    netBookValue -= charge;
    rows.push({ year, charge, accumulated, netBookValue });
  }
  return rows;
}

// ---------------------------------------------------------------------------
// Bank reconciliation
// ---------------------------------------------------------------------------

export interface BankReconciliationInput {
  cashBookBalance: number;
  bankStatementBalance: number;
  /** Items the bank has but the cash book does not. Enter as positive amounts. */
  interestCredited: number;
  bankCharges: number;
  dishonouredCheques: number;
  /** Items the cash book has but the bank does not yet. Enter as positive amounts. */
  lodgementsNotCredited: number;
  unpresentedCheques: number;
}

export interface BankReconciliationResult {
  adjustedCashBook: number;
  adjustedBankStatement: number;
  difference: number;
  reconciled: boolean;
}

/**
 * Adjusts the cash book for items the bank has recorded, and the bank statement for items the business has
 * recorded but the bank has not yet. The two adjusted balances must agree.
 */
export function reconcileBank(input: BankReconciliationInput): BankReconciliationResult | null {
  const amounts = [
    input.cashBookBalance,
    input.bankStatementBalance,
    input.interestCredited,
    input.bankCharges,
    input.dishonouredCheques,
    input.lodgementsNotCredited,
    input.unpresentedCheques,
  ];
  if (!amounts.every(Number.isFinite)) return null;
  const items = [
    input.interestCredited,
    input.bankCharges,
    input.dishonouredCheques,
    input.lodgementsNotCredited,
    input.unpresentedCheques,
  ];
  if (items.some((value) => value < 0)) return null;

  const adjustedCashBook =
    input.cashBookBalance + input.interestCredited - input.bankCharges - input.dishonouredCheques;
  const adjustedBankStatement =
    input.bankStatementBalance + input.lodgementsNotCredited - input.unpresentedCheques;
  const difference = adjustedCashBook - adjustedBankStatement;
  return {
    adjustedCashBook,
    adjustedBankStatement,
    difference,
    reconciled: Math.abs(difference) < 0.005,
  };
}

// ---------------------------------------------------------------------------
// Inventory valuation: FIFO and weighted average cost (AVCO)
// ---------------------------------------------------------------------------

export type StockMovement =
  | { kind: "buy"; quantity: number; unitCost: number }
  | { kind: "sell"; quantity: number };

export interface ValuationMethodResult {
  costOfSales: number;
  closingQuantity: number;
  closingValue: number;
}

export type InventoryValuation =
  | {
      ok: true;
      fifo: ValuationMethodResult;
      avco: ValuationMethodResult;
      /** Cost of all stock bought. Cost of sales plus closing value must equal this for each method. */
      costAvailable: number;
    }
  | { ok: false; error: string };

/** Values stock after a series of purchases and sales, in the order they happen. */
export function valueInventory(movements: StockMovement[]): InventoryValuation {
  for (const [index, move] of movements.entries()) {
    if (!Number.isFinite(move.quantity) || move.quantity <= 0) {
      return { ok: false, error: `Movement ${index + 1}: the quantity must be more than zero.` };
    }
    if (move.kind === "buy" && (!Number.isFinite(move.unitCost) || move.unitCost < 0)) {
      return { ok: false, error: `Movement ${index + 1}: the cost per unit must be zero or more.` };
    }
  }

  // FIFO: sales use the oldest stock first, so keep the stock as layers, oldest first.
  const layers: { quantity: number; unitCost: number }[] = [];
  let fifoCost = 0;
  // AVCO: after each purchase, the average cost per unit is the value divided by the quantity.
  let avcoQuantity = 0;
  let avcoValue = 0;
  let avcoCost = 0;
  let costAvailable = 0;

  for (const [index, move] of movements.entries()) {
    if (move.kind === "buy") {
      layers.push({ quantity: move.quantity, unitCost: move.unitCost });
      costAvailable += move.quantity * move.unitCost;
      avcoQuantity += move.quantity;
      avcoValue += move.quantity * move.unitCost;
      continue;
    }

    const onHand = layers.reduce((sum, layer) => sum + layer.quantity, 0);
    if (move.quantity > onHand + 1e-9) {
      return {
        ok: false,
        error: `Movement ${index + 1}: selling ${move.quantity} is more than the ${onHand} in stock at that point.`,
      };
    }

    let needed = move.quantity;
    while (needed > 1e-9 && layers.length > 0) {
      const layer = layers[0];
      const taken = Math.min(layer.quantity, needed);
      fifoCost += taken * layer.unitCost;
      layer.quantity -= taken;
      needed -= taken;
      if (layer.quantity <= 1e-9) layers.shift();
    }

    const averageCost = avcoValue / avcoQuantity;
    const soldCost = move.quantity * averageCost;
    avcoCost += soldCost;
    avcoValue -= soldCost;
    avcoQuantity -= move.quantity;
  }

  const fifoClosingQuantity = layers.reduce((sum, layer) => sum + layer.quantity, 0);
  const fifoClosingValue = layers.reduce((sum, layer) => sum + layer.quantity * layer.unitCost, 0);
  return {
    ok: true,
    fifo: {
      costOfSales: fifoCost,
      closingQuantity: fifoClosingQuantity,
      closingValue: fifoClosingValue,
    },
    avco: {
      costOfSales: avcoCost,
      closingQuantity: avcoQuantity,
      closingValue: avcoQuantity > 1e-9 ? avcoValue : 0,
    },
    costAvailable,
  };
}
