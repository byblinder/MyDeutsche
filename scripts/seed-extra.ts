/**
 * Loads the extra learning content (src/data/extra) into Supabase without
 * touching existing progress:
 *  - decks are upserted by slug;
 *  - cards are matched by (deck, word): updated in place or inserted, never
 *    deleted, so spaced-repetition state keeps pointing at the same rows;
 *  - path steps are upserted by slug and the order of each level is rebuilt
 *    (base steps keep their relative order, extras go after their anchor).
 *
 * Usage: npx tsx scripts/seed-extra.ts [--dry]
 */
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync } from "fs";
import { resolve } from "path";
import baseSteps from "../src/data/seed/path-steps.json";
import baseDecks from "../src/data/seed/decks.json";
import { EXTRA_DECKS, EXTRA_STEPS } from "../src/data/extra";

function loadDotEnvLocal() {
  const path = resolve(__dirname, "../.env.local");
  if (!existsSync(path)) return;
  for (const line of readFileSync(path, "utf-8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (/^["'].*["']$/.test(value)) value = value.slice(1, -1);
    if (!(key in process.env)) process.env[key] = value;
  }
}
loadDotEnvLocal();

const dry = process.argv.includes("--dry");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}
const supabase = createClient(url, key, { auth: { persistSession: false } });

const GENDER = { der: "masculino", die: "femenino", das: "neutro" } as const;

/** Final order of every level: base order with extras inserted after their anchor. */
function buildOrder() {
  const byLevel = new Map<string, string[]>();
  for (const s of [...baseSteps].sort((a, b) => a.sort_order - b.sort_order)) {
    if (!byLevel.has(s.level)) byLevel.set(s.level, []);
    byLevel.get(s.level)!.push(s.slug);
  }
  for (const extra of EXTRA_STEPS) {
    const list = byLevel.get(extra.level) ?? [];
    byLevel.set(extra.level, list);
    const at = extra.after === "start" ? -1 : list.indexOf(extra.after);
    if (extra.after !== "start" && at === -1) {
      throw new Error(`${extra.slug}: anchor ${extra.after} not found in ${extra.level}`);
    }
    list.splice(at + 1, 0, extra.slug);
  }
  const order = new Map<string, number>();
  for (const list of byLevel.values()) list.forEach((slug, i) => order.set(slug, i + 1));
  return order;
}

async function main() {
  const order = buildOrder();
  const lastBaseDeck = Math.max(...baseDecks.map((d) => d.sort_order));

  console.log(`Decks: ${EXTRA_DECKS.length}, steps: ${EXTRA_STEPS.length}${dry ? " (dry run)" : ""}`);
  if (dry) {
    for (const s of EXTRA_STEPS) console.log(`  ${s.level} #${order.get(s.slug)} ${s.slug}`);
    return;
  }

  // Decks
  const deckRows = EXTRA_DECKS.map((d, i) => ({
    slug: d.slug,
    level: d.level,
    category: "vocab" as const,
    topic: d.topic,
    title: d.title,
    description: d.description,
    sort_order: lastBaseDeck + 1 + i,
  }));
  const { error: deckError } = await supabase.from("decks").upsert(deckRows, { onConflict: "slug" });
  if (deckError) throw deckError;

  const { data: deckIds, error: idError } = await supabase.from("decks").select("id, slug");
  if (idError) throw idError;
  const deckId = new Map(deckIds!.map((d) => [d.slug, d.id]));

  // Cards: update by (deck, word), insert the rest
  for (const deck of EXTRA_DECKS) {
    const id = deckId.get(deck.slug)!;
    const { data: existing, error } = await supabase.from("cards").select("id, word").eq("deck_id", id);
    if (error) throw error;
    const byWord = new Map((existing ?? []).map((c) => [c.word, c.id]));
    const toInsert: Record<string, unknown>[] = [];
    for (let i = 0; i < deck.cards.length; i++) {
      const card = deck.cards[i];
      const row = {
        deck_id: id,
        word: card.word,
        article: card.article,
        gender: card.article ? GENDER[card.article] : null,
        translation: card.translation,
        example_sentence: card.example_sentence,
        example_translation: card.example_translation,
        tags: card.tags,
        sort_order: i,
      };
      const found = byWord.get(card.word);
      if (found) {
        const { error: upError } = await supabase.from("cards").update(row).eq("id", found);
        if (upError) throw upError;
      } else {
        toInsert.push(row);
      }
    }
    if (toInsert.length) {
      const { error: insError } = await supabase.from("cards").insert(toInsert);
      if (insError) throw insError;
    }
    console.log(`  deck ${deck.slug}: ${deck.cards.length} cards (${toInsert.length} new)`);
  }

  // Extra steps
  const stepRows = EXTRA_STEPS.map((s) => ({
    slug: s.slug,
    level: s.level,
    sort_order: order.get(s.slug)!,
    title: s.title,
    topic: s.topic,
    step_type: s.step_type,
    deck_id: s.deckSlug ? deckId.get(s.deckSlug) ?? null : null,
    content: { sections: s.sections, exercises: s.exercises },
  }));
  const { error: stepError } = await supabase.from("path_steps").upsert(stepRows, { onConflict: "slug" });
  if (stepError) throw stepError;

  // Renumber the base steps
  for (const s of baseSteps) {
    const next = order.get(s.slug)!;
    if (next !== s.sort_order) {
      const { error } = await supabase.from("path_steps").update({ sort_order: next }).eq("slug", s.slug);
      if (error) throw error;
    }
  }
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
