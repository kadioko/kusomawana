import type { Topic } from "@/lib/types";
import { jenniferStart, jenniferMore } from "./jennifer-foundations";
import { jenniferOop } from "./jennifer-oop";
import { jenniferPythonBasics } from "./jennifer-python-basics";
import { jenniferPythonData } from "./jennifer-python-data";
import { jenniferSystems } from "./jennifer-systems";
import { jenniferTopics } from "./jennifer";
import { joshuaAdvanced } from "./joshua-advanced";
import { joshuaPractice } from "./joshua-practice";
import { joshuaStart } from "./joshua-start";
import { joshuaTopics } from "./joshua";
import { graceAdvancedOne } from "./grace-paper-1";
import { graceAdvancedTwo } from "./grace-paper-2";
import { graceWorked } from "./grace-worked";
import { jenniferWorked } from "./jennifer-worked";
import { joshuaWorked } from "./joshua-worked";
import { kadiokoLife } from "./kadioko-life";

/**
 * Built-in topics for each person. The owner's OIT 113 topics live in content/index.ts and are shown with theirs.
 * Each list runs from "start here" through to the harder topics, then the worked practice.
 * Keys are lower-case names, so "Joshua" and "joshua" match.
 */
const topicsByPerson = new Map<string, Topic[]>([
  ["kadioko", kadiokoLife],
  ["joshua", [...joshuaStart, ...joshuaTopics, ...joshuaPractice, ...joshuaAdvanced, ...joshuaWorked]],
  [
    "jennifer",
    [
      jenniferStart,
      ...jenniferPythonBasics,
      ...jenniferPythonData,
      ...jenniferOop,
      ...jenniferTopics,
      ...jenniferMore,
      ...jenniferSystems,
      ...jenniferWorked,
    ],
  ],
  ["grace", [...graceAdvancedOne, ...graceAdvancedTwo, ...graceWorked]],
]);

export function getPersonTopics(name: string | null): Topic[] {
  if (!name) return [];
  return topicsByPerson.get(name.trim().toLocaleLowerCase()) ?? [];
}
