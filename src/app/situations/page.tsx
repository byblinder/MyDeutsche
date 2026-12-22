"use client";

import { useEffect, useState } from "react";
import { authFetch } from "@/lib/authFetch";
import RequireAuth from "@/components/RequireAuth";
import SectionHeader from "@/components/SectionHeader";
import SituationChat from "@/components/SituationChat";
import { getSituations } from "@/lib/data/situations";
import { IconChat, IconSparkles } from "@/components/icons";
import type { Situation } from "@/lib/types/database";

const LAST_KEY = "mydeutsche:last-situation";

function SituationsContent() {
  const [situations, setSituations] = useState<Situation[] | null>(null);
  const [slug, setSlug] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [topic, setTopic] = useState("");
  const [showGen, setShowGen] = useState(false);

  function load() {
    return getSituations().then(setSituations);
  }

  // Abre la última situación usada; si no hay, la primera predefinida.
  useEffect(() => {
    getSituations().then((list) => {
      setSituations(list);
      const last = localStorage.getItem(LAST_KEY);
      const initial =
        list.find((s) => s.slug === last) ??
        list.find((s) => s.source !== "ai") ??
        list[0];
      setSlug(initial?.slug ?? null);
    });
  }, []);

  function select(next: string) {
    setSlug(next);
    localStorage.setItem(LAST_KEY, next);
  }

  async function handleGenerate() {
    setGenerating(true);
    setError(null);
    try {
      const res = await authFetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "situation", topic: topic || undefined }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "No se pudo generar la situación.");
      }
      setTopic("");
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido.");
    } finally {
      setGenerating(false);
    }
  }

  const generator = (
  <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-950/50 to-violet-950/10 p-4">
            <p className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-violet-300/80 uppercase">
              <IconSparkles size={13} />
              Con IA
            </p>
            <p className="mb-3 text-sm text-stone-300">
              Crea una situación nueva: &quot;en el gimnasio&quot;, &quot;con el
              casero&quot;, &quot;en una entrevista&quot;...
            </p>
            <input
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Tema (opcional)"
              className="mb-2 w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-sm outline-none focus:border-violet-400"
            />
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm font-bold tracking-wide uppercase hover:bg-violet-500 disabled:opacity-50"
            >
              {generating ? "Generando..." : "Generar situación"}
            </button>
            {error && <p className="mt-2 text-xs text-rose-400">{error}</p>}
          </div>
  );

  const current = situations?.find((s) => s.slug === slug) ?? null;

  return (
    <div className="animate-fade-in space-y-3 sm:space-y-6">
      <div className="hidden sm:block">
        <SectionHeader section="situations" />
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">
          {/* Mobile: situation picker as a scrolling chip row, generator on demand */}
          <div className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1 lg:hidden [scrollbar-width:none]">
            <button
              onClick={() => setShowGen((v) => !v)}
              className={`flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-3 text-sm font-semibold transition ${
                showGen
                  ? "border-violet-400 bg-violet-500/20 text-violet-200"
                  : "border-violet-500/40 text-violet-300"
              }`}
            >
              <IconSparkles size={14} />
              IA
            </button>
            {(situations ?? []).map((s) => (
              <button
                key={s.id}
                onClick={() => select(s.slug)}
                className={`h-9 max-w-[14rem] shrink-0 truncate rounded-full border px-3.5 text-sm transition ${
                  s.slug === slug
                    ? "border-amber-500 bg-amber-500/15 font-semibold text-amber-300"
                    : "border-stone-700 text-stone-300"
                }`}
              >
                {s.title}
              </button>
            ))}
          </div>
          {showGen && <div className="mb-3 lg:hidden">{generator}</div>}

          {!situations ? (
            <div
              className="h-[60dvh] animate-pulse rounded-2xl bg-stone-900"
              aria-busy="true"
            />
          ) : current ? (
            <SituationChat key={current.slug} situation={current} />
          ) : (
            <p className="text-stone-400">
              No hay situaciones. Genera una con IA.
            </p>
          )}
        </div>

        <aside className="hidden space-y-4 lg:sticky lg:top-8 lg:block lg:self-start">
          <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
            <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
              Tus situaciones
            </p>
            <div className="max-h-[50dvh] space-y-1 overflow-y-auto">
              {(situations ?? []).map((s) => {
                const active = s.slug === slug;
                return (
                  <button
                    key={s.id}
                    onClick={() => select(s.slug)}
                    className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition ${
                      active ? "bg-amber-500/10" : "hover:bg-stone-800/60"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        active
                          ? "bg-amber-500/15 text-amber-400"
                          : "bg-stone-800 text-stone-400"
                      }`}
                    >
                      <IconChat size={18} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={`block truncate text-sm font-semibold ${
                          active ? "text-amber-300" : "text-stone-200"
                        }`}
                      >
                        {s.title}
                      </span>
                      <span className="block truncate text-xs text-stone-500">
                        {s.description}
                      </span>
                    </span>
                    {s.source === "ai" && (
                      <span className="shrink-0 rounded-full border border-violet-800/60 bg-violet-950/30 px-1.5 py-0.5 text-[9px] text-violet-300">
                        IA
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {generator}
        </aside>
      </div>
    </div>
  );
}

export default function SituationsPage() {
  return (
    <RequireAuth>
      <SituationsContent />
    </RequireAuth>
  );
}
