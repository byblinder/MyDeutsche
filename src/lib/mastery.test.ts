import { describe, expect, it } from "vitest";
import {
  classifyGrammarMastery,
  classifyVocabMastery,
  countByMastery,
} from "@/lib/mastery";
import type { LessonProgress, SrsState } from "@/lib/types/database";

const grammar = (score: number) => ({ score }) as LessonProgress;
const vocab = (repetitions: number) => ({ repetitions }) as SrsState;

describe("classifyGrammarMastery", () => {
  it("returns sin_empezar without progress", () => {
    expect(classifyGrammarMastery(null)).toBe("sin_empezar");
    expect(classifyGrammarMastery(undefined)).toBe("sin_empezar");
  });

  it.each([
    [1, "dominado"],
    [0.85, "fuerte"],
    [0.6, "mejora"],
    [0.59, "necesita_mejorar"],
    [0, "necesita_mejorar"],
  ])("maps score %s to %s", (score, level) => {
    expect(classifyGrammarMastery(grammar(score))).toBe(level);
  });
});

describe("classifyVocabMastery", () => {
  it("returns sin_empezar without SRS state", () => {
    expect(classifyVocabMastery(null)).toBe("sin_empezar");
  });

  it.each([
    [0, "necesita_mejorar"],
    [1, "mejora"],
    [2, "fuerte"],
    [4, "dominado"],
  ])("maps %s repetitions to %s", (repetitions, level) => {
    expect(classifyVocabMastery(vocab(repetitions))).toBe(level);
  });
});

describe("countByMastery", () => {
  it("counts every level, including empty ones", () => {
    expect(countByMastery(["fuerte", "fuerte", "dominado"])).toEqual({
      sin_empezar: 0,
      necesita_mejorar: 0,
      mejora: 0,
      fuerte: 2,
      dominado: 1,
    });
  });
});
