import type { Difficulty, Flashcard, Note, Quiz, QuizQuestion, Topic } from "@/lib/types";

const DIFFICULTIES: Difficulty[] = ["intro", "intermediate", "advanced"];
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const LIMITS = {
  slug: 60,
  title: 120,
  shortText: 400,
  longText: 4000,
  sections: 30,
  paragraphs: 60,
  questions: 200,
  options: 8,
  flashcards: 500,
};

type Json = Record<string, unknown>;

function isObject(value: unknown): value is Json {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(value: unknown, path: string, max: number): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`${path} must be some text.`);
  }
  if (value.length > max) {
    throw new Error(`${path} is longer than ${max} characters.`);
  }
  return value.trim();
}

function list(value: unknown, path: string, min: number, max: number): unknown[] {
  if (!Array.isArray(value)) throw new Error(`${path} must be a list.`);
  if (value.length < min) throw new Error(`${path} needs at least ${min} item(s).`);
  if (value.length > max) throw new Error(`${path} can have at most ${max} items.`);
  return value;
}

function object(value: unknown, path: string): Json {
  if (!isObject(value)) throw new Error(`${path} must be an object { ... }.`);
  return value;
}

function uniqueIds(ids: string[], path: string) {
  const seen = new Set<string>();
  for (const id of ids) {
    if (seen.has(id)) throw new Error(`${path} has the id "${id}" more than once. Ids must be unique.`);
    seen.add(id);
  }
}

function validateNote(value: unknown): Note {
  const note = object(value, "note");
  const sections = list(note.sections, "note.sections", 1, LIMITS.sections).map((section, i) => {
    const s = object(section, `note.sections[${i}]`);
    const paragraphs = list(s.paragraphs, `note.sections[${i}].paragraphs`, 1, LIMITS.paragraphs).map(
      (p, j) => text(p, `note.sections[${i}].paragraphs[${j}]`, LIMITS.longText),
    );
    return { title: text(s.title, `note.sections[${i}].title`, LIMITS.title), paragraphs };
  });
  return {
    title: text(note.title, "note.title", LIMITS.title),
    intro: text(note.intro, "note.intro", LIMITS.longText),
    sections,
  };
}

function validateQuiz(value: unknown): Quiz {
  const quiz = object(value, "quiz");
  const questions: QuizQuestion[] = list(quiz.questions, "quiz.questions", 1, LIMITS.questions).map((q, i) => {
    const path = `quiz.questions[${i}]`;
    const item = object(q, path);
    const options = list(item.options, `${path}.options`, 2, LIMITS.options).map((o, j) =>
      text(o, `${path}.options[${j}]`, LIMITS.shortText),
    );
    const correctIndex = item.correctIndex;
    if (typeof correctIndex !== "number" || !Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex >= options.length) {
      throw new Error(`${path}.correctIndex must be a whole number from 0 to ${options.length - 1}. (0 is the first option.)`);
    }
    return {
      id: text(item.id, `${path}.id`, LIMITS.slug),
      prompt: text(item.prompt, `${path}.prompt`, LIMITS.longText),
      options,
      correctIndex,
      explanation: text(item.explanation, `${path}.explanation`, LIMITS.longText),
    };
  });
  uniqueIds(questions.map((q) => q.id), "quiz.questions");
  return {
    title: text(quiz.title, "quiz.title", LIMITS.title),
    description: text(quiz.description, "quiz.description", LIMITS.shortText),
    questions,
  };
}

function validateFlashcards(value: unknown): Flashcard[] {
  const cards = list(value, "flashcards", 1, LIMITS.flashcards).map((c, i) => {
    const path = `flashcards[${i}]`;
    const item = object(c, path);
    return {
      id: text(item.id, `${path}.id`, LIMITS.slug),
      front: text(item.front, `${path}.front`, LIMITS.shortText),
      back: text(item.back, `${path}.back`, LIMITS.shortText),
    };
  });
  uniqueIds(cards.map((c) => c.id), "flashcards");
  return cards;
}

/** Check one topic and return a clean copy. Throws an Error that says what is wrong and where. */
export function validateTopic(value: unknown): Topic {
  const topic = object(value, "A topic");
  const slug = text(topic.slug, "slug", LIMITS.slug);
  if (!SLUG_PATTERN.test(slug)) {
    throw new Error(`slug "${slug}" must use only lower-case letters, numbers and single hyphens, e.g. "bayes-theorem".`);
  }
  const difficulty = topic.difficulty ?? "intro";
  if (!DIFFICULTIES.includes(difficulty as Difficulty)) {
    throw new Error(`difficulty must be one of: ${DIFFICULTIES.join(", ")}.`);
  }
  return {
    slug,
    title: text(topic.title, "title", LIMITS.title),
    description: text(topic.description, "description", LIMITS.shortText),
    emoji: typeof topic.emoji === "string" && topic.emoji.trim() ? topic.emoji.trim().slice(0, 8) : "📘",
    difficulty: difficulty as Difficulty,
    note: validateNote(topic.note),
    quiz: validateQuiz(topic.quiz),
    flashcards: validateFlashcards(topic.flashcards),
  };
}

export type ImportResult = { ok: true; topics: Topic[] } | { ok: false; error: string };

/** Read pasted JSON: either one topic object or a list of topic objects. */
export function parseTopicsJson(source: string): ImportResult {
  let data: unknown;
  try {
    data = JSON.parse(source);
  } catch (err) {
    const reason = err instanceof Error ? err.message : "unknown error";
    return { ok: false, error: `This is not valid JSON (${reason}). Check for missing commas, quotes or brackets.` };
  }
  const items = Array.isArray(data) ? data : [data];
  if (items.length === 0) return { ok: false, error: "The list is empty. Add at least one topic." };
  try {
    const topics = items.map((item, i) => {
      try {
        return validateTopic(item);
      } catch (err) {
        const label = Array.isArray(data) ? `Topic ${i + 1}: ` : "";
        throw new Error(label + (err instanceof Error ? err.message : "invalid topic"));
      }
    });
    const slugs = topics.map((t) => t.slug);
    const repeated = slugs.find((s, i) => slugs.indexOf(s) !== i);
    if (repeated) return { ok: false, error: `The slug "${repeated}" is used by more than one topic in this paste.` };
    return { ok: true, topics };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "This topic is not valid." };
  }
}

export const EXAMPLE_TOPIC_JSON = `{
  "slug": "my-first-topic",
  "title": "My first topic",
  "description": "A short description of what this topic covers.",
  "emoji": "📘",
  "difficulty": "intro",
  "note": {
    "title": "Notes: my first topic",
    "intro": "One or two sentences that introduce the topic.",
    "sections": [
      {
        "title": "Key idea",
        "paragraphs": ["Explain the first idea in plain words.", "Add a second paragraph if you need one."]
      }
    ]
  },
  "quiz": {
    "title": "Quiz: my first topic",
    "description": "Check that you understood the key idea.",
    "questions": [
      {
        "id": "q1",
        "prompt": "Which option is correct?",
        "options": ["The wrong answer", "The right answer", "Another wrong answer"],
        "correctIndex": 1,
        "explanation": "Say why the right answer is right."
      }
    ]
  },
  "flashcards": [
    { "id": "c1", "front": "Question side", "back": "Answer side" }
  ]
}`;
