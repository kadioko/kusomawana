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

export interface Topic {
  slug: string;
  title: string;
  description: string;
  emoji: string;
  difficulty: Difficulty;
  note: Note;
  quiz: Quiz;
  flashcards: Flashcard[];
}

export interface TopicProgress {
  quizBestScore: number;
  quizAttempts: number;
  flashcardsMastered: string[];
  flashcardsReview: string[];
  notesOpened: boolean;
  lastQuizDate: string | null;
}

export type ProgressMap = Record<string, TopicProgress>;
