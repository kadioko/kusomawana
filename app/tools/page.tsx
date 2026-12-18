import StatsCalculator from "@/components/calc/StatsCalculator";
import BinomialCalculator from "@/components/calc/BinomialCalculator";
import PoissonCalculator from "@/components/calc/PoissonCalculator";
import NormalCalculator from "@/components/calc/NormalCalculator";
import RegressionCalculator from "@/components/calc/RegressionCalculator";
import SavingsGoalCalculator from "@/components/calc/SavingsGoalCalculator";
import LoanCalculator from "@/components/calc/LoanCalculator";
import BreakEvenCalculator from "@/components/calc/BreakEvenCalculator";
import LedgerChecker from "@/components/calc/LedgerChecker";
import DepreciationCalculator from "@/components/calc/DepreciationCalculator";
import BankReconciliation from "@/components/calc/BankReconciliation";
import InventoryValuation from "@/components/calc/InventoryValuation";
import SubnetCalculator from "@/components/calc/SubnetCalculator";
import StackQueueSimulator from "@/components/calc/StackQueueSimulator";

export const metadata = {
  title: "Calculators — Kusoma wana",
};

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Calculators
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Do the numbers as you study 🧮
        </h1>
        <p className="mt-3 max-w-2xl text-zinc-600 dark:text-zinc-400">
          Check your homework answers and play with the formulas until they
          click. Every calculator shows the result you&apos;d get by hand.
        </p>
      </header>

      <section className="space-y-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
          Money
        </h2>
        <SavingsGoalCalculator />
        <LoanCalculator />
        <BreakEvenCalculator />
      </section>

      <section className="mt-12 space-y-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
          Accounting
        </h2>
        <LedgerChecker />
        <DepreciationCalculator />
        <BankReconciliation />
        <InventoryValuation />
      </section>

      <section className="mt-12 space-y-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
          Computer science
        </h2>
        <SubnetCalculator />
        <StackQueueSimulator />
      </section>

      <section className="mt-12 space-y-6">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-zinc-500">
          Statistics
        </h2>
        <StatsCalculator />
        <BinomialCalculator />
        <PoissonCalculator />
        <NormalCalculator />
        <RegressionCalculator />
      </section>
    </div>
  );
}
