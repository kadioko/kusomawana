"use client";

import { useEffect } from "react";
import { useProgress } from "@/lib/progress";

export default function MarkNotesOpened({ slug }: { slug: string }) {
  const { markNotesOpened } = useProgress();
  useEffect(() => {
    markNotesOpened(slug);
  }, [slug, markNotesOpened]);
  return null;
}