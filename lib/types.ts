export type Difficulty = "intro" | "intermediate" | "advanced";

export interface NoteSection {
  title: string;
  paragraphs: string[];
}

export interface Note {
  title: string;
  intro: string;
  sections: NoteSection[];
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  title: string;
  description: string;
  questions: QuizQuestion[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

/** A key word with its Swahili equivalent, shown on the notes page. */
export interface GlossaryTerm {
  term: string;
  sw: string;
}

export interface Topic {
  slug: string;
  title: string;
  description: string;
  emoji: string;
  difficulty: Difficulty;
  note: Note;
  quiz: Quiz;
  flashcards: Flashcard[];
  glossary?: GlossaryTerm[];
}

export interface TopicProgress {
  quizBestScore: number;
  quizAttempts: number;
  flashcardsMastered: string[];
  flashcardsReview: string[];
  cardSchedule: Record<string, CardSchedule>;
  notesOpened: boolean;
  lastQuizDate: string | null;
  /** Ids of quiz questions answered wrongly and not yet got right, for the review queue. */
  quizMissed: string[];
}

export interface CardSchedule {
  intervalDays: number;
  ease: number;
  dueAt: string;
}

export type ProgressMap = Record<string, TopicProgress>;

export interface WorkedSolution {
  id: string;
  question: string;
  answer: string;
  steps: string[];
}

export interface SolutionGroup {
  slug: string;
  title: string;
  source: string;
  intro?: string;
  solutions: WorkedSolution[];
}

export interface Formula {
  name: string;
  formula: string;
  when?: string;
}

export interface FormulaSection {
  name: string;
  formulas: Formula[];
}

export interface FormulaSheet {
  slug: string;
  title: string;
  emoji: string;
  sections: FormulaSection[];
}
