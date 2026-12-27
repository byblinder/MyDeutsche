/**
 * Pushes edited lesson content (theory + exercises) from src/data to
 * Supabase. It only updates the `content` column of existing path steps and
 * grammar lessons, matched by slug: progress, step order and cards are left
 * untouched.
 *
 * Usage: npx tsx scripts/sync-content.ts [--dry]
 */
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync } from "fs";
import { resolve } from "path";
import pathSteps from "../src/data/seed/path-steps.json";
import grammarLessons from "../src/data/seed/grammar-lessons.json";
import { EXTRA_STEPS } from "../src/data/extra";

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
if (!url || !key) throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY");
const supabase = createClient(url, key, { auth: { persistSession: false } });

/** JSON with sorted keys: jsonb does not keep the key order of the file. */
function canonical(value: unknown): string {
  return JSON.stringify(value, (_, v) =>
    v && typeof v === "object" && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
      : v
  );
}

async function sync(table: "path_steps" | "grammar_lessons", rows: { slug: string; content: unknown }[]) {
  const { data, error } = await supabase.from(table).select("slug, content");
  if (error) throw error;
  const current = new Map((data ?? []).map((r) => [r.slug as string, canonical(r.content)]));
  let changed = 0;
  for (const row of rows) {
    if (!current.has(row.slug)) {
      console.warn(`${table}: ${row.slug} not in the database, skipped`);
      continue;
    }
    if (current.get(row.slug) === canonical(row.content)) continue;
    changed++;
    if (dry) continue;
    const { error: updateError } = await supabase
      .from(table)
      .update({ content: row.content })
      .eq("slug", row.slug);
    if (updateError) throw updateError;
  }
  console.log(`${table}: ${changed} ${dry ? "would change" : "updated"}`);
}

(async () => {
  await sync("path_steps", [
    ...pathSteps,
    ...EXTRA_STEPS.map((s) => ({ slug: s.slug, content: { sections: s.sections, exercises: s.exercises } })),
  ]);
  await sync("grammar_lessons", grammarLessons);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
