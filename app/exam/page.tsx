import MockExam from "@/components/MockExam";

export const metadata = {
  title: "Mock Exam — Kusoma wana",
};

export default function ExamPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <header className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-600">
          Mock exam
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Simulate the real paper 🏆
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
          Questions pulled from every topic in your study space, timed, marked,
          and scored against the 40% pass mark. No pressure — it&apos;s practice.
        </p>
      </header>
      <MockExam />
    </div>
  );
}