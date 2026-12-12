import type { ExtraPack } from "./types";
import { alfabetoDeck, alfabetoStep, konsonantenDeck, konsonantenStep, saludosDeck, saludosStep } from "./a1/sounds";
import { satzbauDeck, satzbauStep, trennbareDeck, trennbareStep } from "./a1/grammar";
import { A1_NUMBERS_DECKS, A1_NUMBERS_STEPS } from "./a1/numbers";

export const A1_EXTRA: ExtraPack = {
  steps: [alfabetoStep, konsonantenStep, saludosStep, satzbauStep, trennbareStep, ...A1_NUMBERS_STEPS],
  decks: [alfabetoDeck, konsonantenDeck, saludosDeck, satzbauDeck, trennbareDeck, ...A1_NUMBERS_DECKS],
};
