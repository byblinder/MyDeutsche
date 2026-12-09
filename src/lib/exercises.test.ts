import { describe, expect, it } from "vitest";
import {
  buildCardExercises,
  exerciseForCard,
  isTypedCorrect,
  normalizeAnswer,
} from "@/lib/exercises";
import type { Card } from "@/lib/types/database";

function card(id: string, word: string, translation: string, article: string | null = null): Card {
  return {
    id,
    word,
    translation,
    article,
    example_sentence: null,
    example_translation: null,
  } as Card;
}

const POOL = [
  card("1", "Tisch", "mesa", "der"),
  card("2", "Lampe", "lámpara", "die"),
  card("3", "Buch", "libro", "das"),
  card("4", "Haus", "casa", "das"),
  card("5", "Hund", "perro", "der"),
];

describe("normalizeAnswer", () => {
  it("accepts ae/oe/ue/ss typed on phone keyboards", () => {
    expect(normalizeAnswer("Schönes Mädchen, grüße")).toBe(normalizeAnswer("Schoenes Maedchen gruesse"));
  });

  it("ignores case, punctuation and extra spaces", () => {
    expect(normalizeAnswer("  Wie  geht's?  ")).toBe("wie gehts");
  });
});

describe("isTypedCorrect", () => {
  it("accepts the exact answer", () => {
    expect(isTypedCorrect("der Tisch", "der Tisch")).toBe(true);
  });

  it("accepts the noun without its article", () => {
    expect(isTypedCorrect("tisch", "der Tisch")).toBe(true);
  });

  it("accepts umlaut alternatives", () => {
    expect(isTypedCorrect("das Maedchen", "das Mädchen")).toBe(true);
  });

  it("rejects wrong or empty input", () => {
    expect(isTypedCorrect("die Tisch", "der Tisch")).toBe(false);
    expect(isTypedCorrect("   ", "der Tisch")).toBe(false);
  });
});

describe("exerciseForCard", () => {
  it("slot 0 builds a listening question whose choices include the answer", () => {
    const ex = exerciseForCard(POOL[0], POOL, 0);
    expect(ex.kind).toBe("choice");
    if (ex.kind !== "choice") return;
    expect(ex.listen).toBe(true);
    expect(ex.audio).toBe("der Tisch");
    expect(ex.choices).toContain("mesa");
    expect(new Set(ex.choices).size).toBe(ex.choices.length);
    expect(ex.choices).toHaveLength(4);
  });

  it("slot 1 asks for the German word with its article", () => {
    const ex = exerciseForCard(POOL[0], POOL, 1);
    expect(ex.answer).toBe("der Tisch");
  });

  it("slot 2 asks for the article with der/die/das", () => {
    const ex = exerciseForCard(POOL[1], POOL, 2);
    expect(ex.kind).toBe("choice");
    if (ex.kind !== "choice") return;
    expect(ex.answer).toBe("die");
    expect(ex.choices.sort()).toEqual(["das", "der", "die"]);
  });

  it("falls back to typing when the pool is too small for distractors", () => {
    const ex = exerciseForCard(POOL[0], POOL.slice(0, 2), 0);
    expect(ex.kind).toBe("type");
  });
});

describe("buildCardExercises", () => {
  it("returns nothing with fewer than two cards", () => {
    expect(buildCardExercises([POOL[0]])).toEqual([]);
  });

  it("caps the number of exercises at max", () => {
    expect(buildCardExercises(POOL, 3)).toHaveLength(3);
    expect(buildCardExercises(POOL)).toHaveLength(POOL.length);
  });
});
