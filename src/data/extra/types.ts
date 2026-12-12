import type { Slide } from "@/data/visual/slides";

export type Article = "der" | "die" | "das";

export interface ExtraCard {
  word: string;
  article: Article | null;
  translation: string;
  example_sentence: string;
  example_translation: string;
  tags: string[];
}

export interface ExtraDeck {
  slug: string;
  level: "A1" | "A2" | "B1" | "B2";
  title: string;
  description: string;
  topic: string;
  cards: ExtraCard[];
}

export interface ExtraExercise {
  prompt: string;
  choices: string[];
  answer: string;
  explanation: string;
}

export interface ExtraStep {
  slug: string;
  level: "A1" | "A2" | "B1" | "B2";
  /** Slug of the existing step this one goes right after; "start" = first of its level. */
  after: string;
  title: string;
  topic: string;
  step_type: "lesson" | "exam";
  deckSlug: string | null;
  sections: { heading: string; body: string }[];
  exercises: ExtraExercise[];
  slides: Slide[];
}

export interface ExtraPack {
  steps: ExtraStep[];
  decks: ExtraDeck[];
}

/** Compact card builder: c(article, word, translation, example, exampleTranslation, ...tags) */
export function c(
  article: Article | null,
  word: string,
  translation: string,
  example: string,
  exampleTranslation: string,
  ...tags: string[]
): ExtraCard {
  return {
    word,
    article,
    translation,
    example_sentence: example,
    example_translation: exampleTranslation,
    tags,
  };
}

/** Compact exercise builder. */
export function q(
  prompt: string,
  choices: string[],
  answer: string,
  explanation: string
): ExtraExercise {
  return { prompt, choices, answer, explanation };
}
