"use client";

export default function PrintButton({ label = "Print / save PDF" }: { label?: string }) {
  return (
    <button
      onClick={() => window.print()}
      className="no-print rounded-full bg-indigo-600 px-5 py-2.5 font-semibold text-white transition hover:bg-indigo-500"
    >
      🖨️ {label}
    </button>
  );
}