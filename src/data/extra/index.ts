import type { Slide } from "@/data/visual/slides";
import type { ExtraPack } from "./types";
import { A1_EXTRA } from "./a1";

export const EXTRA_PACKS: ExtraPack[] = [A1_EXTRA];

export const EXTRA_STEPS = EXTRA_PACKS.flatMap((p) => p.steps);
export const EXTRA_DECKS = EXTRA_PACKS.flatMap((p) => p.decks);

export const EXTRA_SLIDES: Record<string, Slide[]> = Object.fromEntries(
  EXTRA_STEPS.map((s) => [s.slug, s.slides])
);
