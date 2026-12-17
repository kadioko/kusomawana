import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "katex/dist/katex.min.css";
import "./globals.css";
import { ProgressProvider } from "@/lib/progress";
import StudyGate from "@/components/StudyGate";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kusoma wana — OIT 113 study hub",
  description:
    "Notes, quizzes and flashcards for Probability & Statistics (OIT 113), with separate study spaces for everyone.",
};

function Nav() {
  return (
    <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
            📚
          </span>
          <span>
            Kusoma <span className="text-indigo-600">wana</span>
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
          <Link href="/" className="transition hover:text-indigo-600">
            Topics
          </Link>
          <Link href="/solutions" className="transition hover:text-indigo-600">
            Solutions
          </Link>
          <Link href="/formulas" className="transition hover:text-indigo-600">
            Formulas
          </Link>
          <Link href="/tools" className="transition hover:text-indigo-600">
            Tools
          </Link>
          <Link href="/exam" className="transition hover:text-indigo-600">
            Exam
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
        <ProgressProvider>
          <StudyGate>
          <Nav />
          <main className="flex-1">{children}</main>
          <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800">
            Kusoma wana &middot; study together, grow together.
          </footer>
          </StudyGate>
        </ProgressProvider>
      </body>
    </html>
  );
}


