"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import RequireAuth from "@/components/RequireAuth";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { shuffle } from "@/lib/feedback";
import { PLACEMENT_QUESTIONS, type PlacementLevel } from "@/data/placement";
import { LEVEL_ORDER } from "@/lib/data/path";
import { PLACEMENT_PASS, placementStep, type BlockScore } from "@/lib/placement";
import { IconArrowRight, IconCheck, IconClose } from "@/components/icons";

const DONT_KNOW = "__dont_know__";
const BLOCK_SIZE = PLACEMENT_QUESTIONS.A1.length;
const MAX_QUESTIONS = BLOCK_SIZE * LEVEL_ORDER.length;

const LEVEL_TEXT: Record<PlacementLevel, string> = {
  A1: "Empiezas por la base: pronunciación, presentarte, números y las frases del día a día.",
  A2: "Ya te defiendes en lo básico. Toca el Dativ, el pasado hablado (Perfekt) y las subordinadas.",
  B1: "Te comunicas bien. Ahora: Konjunktiv II, pasiva, relativas y Genitiv.",
  B2: "Nivel avanzado: discurso indirecto, conectores, estilo y textos argumentativos.",
};

const PRIMARY_BTN =
  "flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3.5 text-base font-bold text-stone-950 transition active:scale-[0.98] disabled:opacity-40";

type Result = { level: PlacementLevel; mastered: boolean };

function ExitButton() {
  return (
    <Link
      href="/learn"
      aria-label="Salir"
      className="flex h-10 w-10 items-center justify-center rounded-full text-stone-400 active:bg-stone-800"
    >
      <IconClose size={20} />
    </Link>
  );
}

function PlacementContent() {
  const router = useRouter();
  const [started, setStarted] = useState(false);
  const [level, setLevel] = useState<PlacementLevel>("A1");
  const [index, setIndex] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [blocks, setBlocks] = useState<BlockScore[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [saveError, setSaveError] = useState(false);

  const question = PLACEMENT_QUESTIONS[level][index];
  const choices = useMemo(() => shuffle(question.choices), [question]);
  const asked = blocks.length * BLOCK_SIZE + index + 1;

  useEffect(() => {
    if (!result) return;
    getSupabaseBrowserClient()
      .auth.updateUser({
        data: { placement_level: result.level, placement_at: new Date().toISOString() },
      })
      .then(({ error }) => setSaveError(Boolean(error)));
  }, [result]);

  function answer() {
    if (selected === null) return;
    const total = correct + (selected === question.answer ? 1 : 0);
    setSelected(null);
    if (index + 1 < BLOCK_SIZE) {
      setCorrect(total);
      setIndex(index + 1);
      return;
    }
    const nextBlocks = [...blocks, { level, correct: total, total: BLOCK_SIZE }];
    setBlocks(nextBlocks);
    setCorrect(0);
    setIndex(0);
    const outcome = placementStep(nextBlocks);
    if (outcome.done) setResult({ level: outcome.level, mastered: outcome.mastered });
    else setLevel(outcome.nextLevel);
  }

  if (!started) {
    return (
      <div className="animate-fade-in mx-auto max-w-xl space-y-6">
        <ExitButton />
        <div className="space-y-3">
          <p className="font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
            Prueba de nivel
          </p>
          <h1 className="font-display text-4xl leading-none font-bold tracking-tight">
            ¿Por dónde empiezas?
          </h1>
          <p className="text-stone-400">
            Unas preguntas de A1 a B2 para saber tu nivel real y empezar la ruta en el sitio
            adecuado.
          </p>
        </div>
        <ul className="space-y-3 rounded-2xl border border-stone-800 bg-stone-900/50 p-5 text-sm text-stone-300">
          <li className="flex gap-3">
            <span className="text-amber-400">1</span>
            Empieza fácil y sube de nivel mientras aciertes. Se para al encontrar tu nivel
            (máximo {MAX_QUESTIONS} preguntas, unos 5 minutos).
          </li>
          <li className="flex gap-3">
            <span className="text-amber-400">2</span>
            No te corrige sobre la marcha: es una prueba, no una lección.
          </li>
          <li className="flex gap-3">
            <span className="text-amber-400">3</span>
            Si no lo sabes, pulsa «No lo sé». Adivinar te pondría en un nivel que no es el tuyo.
          </li>
        </ul>
        <button onClick={() => setStarted(true)} className={PRIMARY_BTN}>
          Empezar la prueba
          <IconArrowRight />
        </button>
      </div>
    );
  }

  if (result) {
    return (
      <div className="animate-fade-in mx-auto max-w-xl space-y-6">
        <ExitButton />
        <div className="space-y-4 rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-950/60 to-amber-950/10 p-6 text-center">
          <p className="font-mono text-[11px] tracking-[0.2em] text-amber-300/80 uppercase">
            Tu nivel recomendado
          </p>
          <p className="font-display animate-pop text-7xl leading-none font-bold text-amber-400">
            {result.level}
          </p>
          <p className="text-stone-300">
            {result.mastered
              ? "Has acertado casi todo, incluso en B2. Repasa B2 para pulir los detalles."
              : LEVEL_TEXT[result.level]}
          </p>
        </div>

        <div className="space-y-2 rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
          {blocks.map((b) => {
            const passed = b.correct >= PLACEMENT_PASS;
            return (
              <div key={b.level} className="flex items-center gap-3 text-sm">
                <span className="w-8 font-mono font-bold text-stone-300">{b.level}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-800">
                  <div
                    className={`h-full rounded-full ${passed ? "bg-emerald-500" : "bg-rose-500/70"}`}
                    style={{ width: `${(b.correct / b.total) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-stone-400">
                  {b.correct}/{b.total}
                </span>
                <span className={passed ? "text-emerald-400" : "text-stone-600"}>
                  {passed ? <IconCheck size={14} /> : <IconClose size={14} />}
                </span>
              </div>
            );
          })}
        </div>

        {saveError && (
          <p className="text-sm text-rose-400">
            No se pudo guardar el resultado. Puedes empezar igualmente en {result.level}.
          </p>
        )}

        <div className="space-y-2">
          <button onClick={() => router.push("/learn")} className={PRIMARY_BTN}>
            Empezar en {result.level}
            <IconArrowRight />
          </button>
          <p className="text-center text-xs text-stone-500">
            Los niveles anteriores siguen abiertos por si quieres repasar.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in mx-auto max-w-xl space-y-5">
      <div className="flex items-center gap-3">
        <ExitButton />
        <div
          className="h-2 flex-1 overflow-hidden rounded-full bg-stone-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={BLOCK_SIZE}
          aria-valuenow={index}
        >
          <div
            className="h-full rounded-full bg-amber-500 transition-all"
            style={{ width: `${(index / BLOCK_SIZE) * 100}%` }}
          />
        </div>
        <span className="rounded-full bg-amber-500/15 px-2.5 py-1 font-mono text-xs font-bold text-amber-300">
          {level}
        </span>
      </div>

      <p className="font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
        Pregunta {asked}
      </p>

      {question.passage && (
        <blockquote className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4 text-[17px] leading-relaxed text-stone-100">
          {question.passage}
        </blockquote>
      )}

      <h2 className="text-xl leading-snug font-semibold">{question.prompt}</h2>

      <div className="space-y-2.5">
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => setSelected(choice)}
            className={`w-full rounded-2xl border px-4 py-3.5 text-left text-base transition active:scale-[0.99] ${
              selected === choice
                ? "border-amber-500 bg-amber-500/15 text-amber-200"
                : "border-stone-700 text-stone-200 hover:border-stone-500"
            }`}
          >
            {choice}
          </button>
        ))}
        <button
          onClick={() => setSelected(DONT_KNOW)}
          className={`w-full rounded-2xl border border-dashed px-4 py-3 text-sm transition ${
            selected === DONT_KNOW
              ? "border-stone-400 bg-stone-800 text-stone-200"
              : "border-stone-700 text-stone-500 hover:text-stone-300"
          }`}
        >
          No lo sé
        </button>
      </div>

      <button onClick={answer} disabled={selected === null} className={PRIMARY_BTN}>
        Continuar
      </button>
    </div>
  );
}

export default function PlacementPage() {
  return (
    <RequireAuth>
      <PlacementContent />
    </RequireAuth>
  );
}
