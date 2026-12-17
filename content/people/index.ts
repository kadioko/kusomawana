import type { Topic } from "@/lib/types";
import { jenniferTopics } from "./jennifer";
import { joshuaTopics } from "./joshua";

/**
 * Built-in topics for people other than the owner. The owner's OIT 113 topics live in content/index.ts.
 * Keys are lower-case names, so "Joshua" and "joshua" match.
 */
const topicsByPerson = new Map<string, Topic[]>([
  ["joshua", joshuaTopics],
  ["jennifer", jenniferTopics],
]);

export function getPersonTopics(name: string | null): Topic[] {
  if (!name) return [];
  return topicsByPerson.get(name.trim().toLocaleLowerCase()) ?? [];
}
