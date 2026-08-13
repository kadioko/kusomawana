import StatsCalculator from "@/components/calc/StatsCalculator";
import BinomialCalculator from "@/components/calc/BinomialCalculator";
import PoissonCalculator from "@/components/calc/PoissonCalculator";
import NormalCalculator from "@/components/calc/NormalCalculator";
import RegressionCalculator from "@/components/calc/RegressionCalculator";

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

      <div className="space-y-6">
        <StatsCalculator />
        <BinomialCalculator />
        <PoissonCalculator />
        <NormalCalculator />
        <RegressionCalculator />
      </div>
    </div>
  );
}