import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { ProgressProvider } from "@/lib/progress";
import { WorkspaceProvider } from "@/lib/workspace";
import StudyGate from "@/components/StudyGate";
import Nav from "@/components/Nav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kusoma wana — study hub",
  description:
    "Notes, quizzes, flashcards and practice tools, with a separate study space for each person.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
        <ProgressProvider>
          <WorkspaceProvider>
            <StudyGate>
              <Nav />
              <main className="flex-1">{children}</main>
              <footer className="border-t border-zinc-200 py-6 text-center text-sm text-zinc-500 dark:border-zinc-800">
                Kusoma wana &middot; study together, grow together.
              </footer>
            </StudyGate>
          </WorkspaceProvider>
        </ProgressProvider>
      </body>
    </html>
  );
}
