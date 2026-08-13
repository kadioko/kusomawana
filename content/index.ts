import type { Topic } from "@/lib/types";
import { dataSampling } from "./data-sampling";
import { descriptiveStatistics } from "./descriptive-statistics";
import { probability } from "./probability";
import { distributions } from "./probability-distributions";
import { hypothesisTesting } from "./hypothesis-testing";
import { correlationRegression } from "./correlation-regression";

export const topics: Topic[] = [
  dataSampling,
  descriptiveStatistics,
  probability,
  distributions,
  hypothesisTesting,
  correlationRegression,
];

export function getTopic(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getTopics(): Topic[] {
  return topics;
}