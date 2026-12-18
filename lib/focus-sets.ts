/** A group of chapters to practise first, taken from an examiner's report. */
export interface FocusSet {
  slug: string;
  title: string;
  source: string;
  description: string;
  topicSlugs: string[];
}

/**
 * Chapters a person should practise first. A set only appears for a person who has at least one of its chapters.
 * Chapter slugs must match the topic slugs in content/people.
 */
export const FOCUS_SETS: FocusSet[] = [
  {
    slug: "necta-2022-weak-spots",
    title: "NECTA 2022 weak spots",
    source: "NECTA, Advanced Mathematics CIRA report for ACSEE 2022",
    description:
      "In 2022 candidates did poorly on integration, and only averagely on probability, coordinate geometry I and differentiation.",
    topicSlugs: ["integration", "probability", "coordinate-geometry-1", "differentiation"],
  },
];
