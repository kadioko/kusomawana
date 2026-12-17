import Link from "next/link";

interface EmptyStateProps {
  title: string;
  message: string;
  /** Optional button, e.g. to Settings where topics are added. */
  action?: { href: string; label: string };
}

export default function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-zinc-300 bg-white p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
      <p className="text-lg font-semibold">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600 dark:text-zinc-400">{message}</p>
      {action && (
        <Link
          href={action.href}
          className="mt-5 inline-block rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          {action.label}
        </Link>
      )}
    </div>
  );
}
