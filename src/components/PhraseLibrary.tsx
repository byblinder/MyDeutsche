"use client";

import { useEffect, useState } from "react";
import { authFetch } from "@/lib/authFetch";
import {
  addPronunciationPhrase,
  deletePronunciationPhrase,
} from "@/lib/data/pronunciation";
import { getSituations } from "@/lib/data/situations";
import type { PronunciationPhrase } from "@/lib/types/database";

interface Suggestion {
  text: string;
  translation: string;
  source: "situation" | "ai";
}

const LABEL = "mb-2 font-mono text-[11px] tracking-[0.2em] uppercase";

export default function PhraseLibrary({
  userId,
  phrases,
  bestScores,
  activeText,
  onPractice,
  onChanged,
}: {
  userId: string;
  phrases: PronunciationPhrase[];
  bestScores: Map<string, number>;
  activeText: string | null;
  onPractice: (text: string, translation: string) => void;
  onChanged: () => void;
}) {
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [candidates, setCandidates] = useState<Suggestion[]>([]);

  // Candidate phrases come from the user's situations (seed and AI-generated).
  useEffect(() => {
    getSituations()
      .then((situations) => {
        const list: Suggestion[] = [];
        for (const s of [...situations].sort((a, b) => (a.source === "ai" ? -1 : 1) - (b.source === "ai" ? -1 : 1))) {
          for (const step of s.dialogue) {
            const t = step.text_de?.trim();
            if (t && t.length >= 6 && t.length <= 70) {
              list.push({ text: t, translation: step.text_es ?? "", source: s.source === "ai" ? "ai" : "situation" });
            }
          }
        }
        setCandidates(list);
      })
      .catch(() => setCandidates([]));
  }, []);

  const saved = new Set(phrases.map((p) => p.text));
  const suggestions = candidates.filter((c) => !saved.has(c.text)).slice(0, 4);

  async function addCustom(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    setBusy(true);
    setError(null);
    try {
      const res = await authFetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "phrase-translate", text }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "No se pudo traducir.");
      await addPronunciationPhrase(userId, data.german, data.translation || null, "custom");
      setInput("");
      onChanged();
      onPractice(data.german, data.translation ?? "");
    } catch (err) {
      setError(
        err instanceof Error && /pronunciation_phrases/.test(err.message)
          ? "Falta la tabla en la base de datos (migración 0009)."
          : err instanceof Error
            ? err.message
            : "Error al añadir."
      );
    } finally {
      setBusy(false);
    }
  }

  async function addSuggestion(s: Suggestion) {
    try {
      await addPronunciationPhrase(userId, s.text, s.translation || null, s.source);
      onChanged();
    } catch {
      setError("No se pudo guardar la frase.");
    }
  }

  async function remove(id: string) {
    try {
      await deletePronunciationPhrase(id);
      onChanged();
    } catch {
      setError("No se pudo borrar la frase.");
    }
  }

  return (
    <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
      <h2 className={`${LABEL} text-stone-500`}>Mis frases · {phrases.length}</h2>

      <form onSubmit={addCustom} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escríbela en español, inglés..."
          className="min-w-0 flex-1 rounded-xl border border-stone-800 bg-stone-950 px-3 py-2 text-sm outline-none transition focus:border-amber-500/60"
        />
        <button
          disabled={busy || !input.trim()}
          className="shrink-0 rounded-xl bg-amber-500 px-3 py-2 text-sm font-bold text-stone-950 transition hover:bg-amber-400 disabled:opacity-50"
        >
          {busy ? "..." : "Añadir"}
        </button>
      </form>
      <p className="mt-1.5 text-xs text-stone-600">La IA la traduce al alemán y la guarda para practicarla.</p>
      {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}

      {phrases.length > 0 && (
        <ul className="mt-3 space-y-0.5">
          {phrases.map((p) => {
            const best = bestScores.get(p.text);
            return (
              <li
                key={p.id}
                className={`group flex items-center gap-1 rounded-xl transition hover:bg-stone-800/60 ${
                  activeText === p.text ? "bg-stone-800/60" : ""
                }`}
              >
                <button
                  onClick={() => onPractice(p.text, p.translation ?? "")}
                  className="min-w-0 flex-1 px-2 py-2 text-left"
                >
                  <span className="block truncate text-sm">{p.text}</span>
                  {p.translation && (
                    <span className="block truncate text-xs text-stone-500">{p.translation}</span>
                  )}
                </button>
                {best !== undefined && (
                  <span
                    className={`font-mono text-xs ${best > 0.75 ? "text-emerald-400" : "text-amber-400"}`}
                    title="Mejor resultado"
                  >
                    {Math.round(best * 100)}%
                  </span>
                )}
                <button
                  onClick={() => remove(p.id)}
                  aria-label="Quitar frase"
                  title="Quitar"
                  className="px-2 py-1 text-stone-600 opacity-0 transition group-hover:opacity-100 hover:text-rose-400"
                >
                  ×
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {suggestions.length > 0 && (
        <div className="mt-4 border-t border-stone-800 pt-3">
          <h3 className={`${LABEL} text-violet-300/80`}>De tus situaciones</h3>
          <ul className="space-y-0.5">
            {suggestions.map((s) => (
              <li key={s.text} className="flex items-center gap-2 rounded-xl px-2 py-1.5">
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm">{s.text}</span>
                  {s.translation && (
                    <span className="block truncate text-xs text-stone-500">{s.translation}</span>
                  )}
                </span>
                <button
                  onClick={() => addSuggestion(s)}
                  className="shrink-0 rounded-lg border border-stone-700 px-2 py-1 text-xs font-semibold text-stone-300 transition hover:bg-stone-800"
                >
                  + Añadir
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
