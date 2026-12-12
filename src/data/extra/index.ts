import type { Slide } from "@/data/visual/slides";
import type { ExtraPack } from "./types";
import { A1_EXTRA } from "./a1";
import { A2_EXTRA } from "./a2";
import { B1_EXTRA } from "./b1";
import { B2_EXTRA } from "./b2";

export const EXTRA_PACKS: ExtraPack[] = [A1_EXTRA, A2_EXTRA, B1_EXTRA, B2_EXTRA];

export const EXTRA_STEPS = EXTRA_PACKS.flatMap((p) => p.steps);
export const EXTRA_DECKS = EXTRA_PACKS.flatMap((p) => p.decks);

export const EXTRA_SLIDES: Record<string, Slide[]> = Object.fromEntries(
  EXTRA_STEPS.map((s) => [s.slug, s.slides])
);
