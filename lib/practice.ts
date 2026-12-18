import type { ProgressMap, QuizQuestion, Topic } from "@/lib/types";

/** One question to practise, with the topic it belongs to. */
export interface PracticeItem {
  topicSlug: string;
  topicTitle: string;
  question: QuizQuestion;
}

/** Returns a shuffled copy of the array. */
export function shuffled<T>(array: T[]): T[] {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Every quiz question in a topic, ready to practise. */
export function itemsForTopic(topic: Topic): PracticeItem[] {
  return topic.quiz.questions.map((question) => ({
    topicSlug: topic.slug,
    topicTitle: topic.title,
    question,
  }));
}

/** Questions answered wrongly and not yet got right, across all of a person's topics. */
export function reviewQueue(topics: Topic[], progress: ProgressMap): PracticeItem[] {
  const items: PracticeItem[] = [];
  for (const topic of topics) {
    const missed = new Set(progress[topic.slug]?.quizMissed ?? []);
    if (missed.size === 0) continue;
    for (const question of topic.quiz.questions) {
      if (missed.has(question.id)) {
        items.push({ topicSlug: topic.slug, topicTitle: topic.title, question });
      }
    }
  }
  return items;
}

/**
 * Flashcards that were scheduled and are due now. Cards never seen are not counted, because
 * they are not a review yet.
 */
export function dueFlashcards(topic: Topic, progress: ProgressMap, now: number = Date.now()): number {
  const schedule = progress[topic.slug]?.cardSchedule ?? {};
  return topic.flashcards.filter((card) => {
    const entry = schedule[card.id];
    return entry !== undefined && new Date(entry.dueAt).getTime() <= now;
  }).length;
}
