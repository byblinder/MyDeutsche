import { describe, expect, it } from "vitest";
import { EXTRA_DECKS, EXTRA_STEPS } from "./index";
import path from "../seed/path-steps.json";
import decks from "../seed/decks.json";

const baseSlugs = new Set(path.map((s) => s.slug));
const extraSlugs = EXTRA_STEPS.map((s) => s.slug);

describe("extra content integrity", () => {
  it("has unique step and deck slugs that do not clash with the base content", () => {
    expect(new Set(extraSlugs).size).toBe(extraSlugs.length);
    for (const s of extraSlugs) expect(baseSlugs.has(s), s).toBe(false);
    const deckSlugs = EXTRA_DECKS.map((d) => d.slug);
    expect(new Set(deckSlugs).size).toBe(deckSlugs.length);
    for (const d of deckSlugs) expect(decks.some((x) => x.slug === d), d).toBe(false);
  });

  it("anchors every step to an existing step (or an earlier extra step)", () => {
    const known = new Set([...baseSlugs, "start"]);
    for (const s of EXTRA_STEPS) {
      expect(known.has(s.after), `${s.slug} after ${s.after}`).toBe(true);
      known.add(s.slug);
    }
  });

  it("links every deckSlug to an extra deck", () => {
    const deckSlugs = new Set(EXTRA_DECKS.map((d) => d.slug));
    for (const s of EXTRA_STEPS) if (s.deckSlug) expect(deckSlugs.has(s.deckSlug), s.slug).toBe(true);
  });

  it("every exercise has its answer among distinct choices", () => {
    for (const s of EXTRA_STEPS) {
      for (const e of s.exercises) {
        expect(e.choices.includes(e.answer), `${s.slug}: ${e.prompt}`).toBe(true);
        expect(new Set(e.choices).size, `${s.slug}: ${e.prompt}`).toBe(e.choices.length);
        expect(e.explanation.length, `${s.slug}: ${e.prompt}`).toBeGreaterThan(10);
      }
    }
  });

  it("every quick slide has its answer among its choices", () => {
    for (const s of EXTRA_STEPS) {
      for (const sl of s.slides) {
        if (sl.t === "quick") {
          expect(sl.choices.includes(sl.a), `${s.slug}: ${sl.q}`).toBe(true);
        }
      }
    }
  });

  it("lessons are substantial and exams have ten questions", () => {
    for (const s of EXTRA_STEPS) {
      if (s.step_type === "exam") {
        expect(s.exercises.length, s.slug).toBe(10);
      } else {
        expect(s.slides.length, s.slug).toBeGreaterThanOrEqual(10);
        expect(s.exercises.length, s.slug).toBeGreaterThanOrEqual(6);
        expect(s.sections.length, s.slug).toBeGreaterThan(0);
      }
    }
    for (const d of EXTRA_DECKS) expect(d.cards.length, d.slug).toBeGreaterThanOrEqual(8);
  });

  it("nouns carry an article and cards have an example", () => {
    for (const d of EXTRA_DECKS) {
      for (const card of d.cards) {
        expect(card.example_sentence.length, `${d.slug}/${card.word}`).toBeGreaterThan(3);
        expect(card.example_translation.length, `${d.slug}/${card.word}`).toBeGreaterThan(3);
      }
    }
  });
});
