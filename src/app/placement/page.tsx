"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import { useT } from "@/components/LanguageProvider";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { authFetch } from "@/lib/authFetch";
import { shuffle } from "@/lib/feedback";
import { speakGerman } from "@/lib/speech";
import { useVoiceRecorder, type VoiceResult } from "@/lib/useVoiceRecorder";
import {
  PLACEMENT_LEVELS,
  SKILL_LABEL,
  SPEAKING_TASKS,
  WRITING_TASKS,
  type PlacementLevel,
  type PlacementQuestion,
  type PlacementSkill,
  type ProductionTask,
} from "@/data/placement";
import {
  PRODUCTION_LEVELS,
  blockPassed,
  blockScore,
  findQuestion,
  isPlacementLevel,
  pickBlock,
  placementStep,
  skillTotals,
  weakestSkill,
  type BlockResult,
  type PlacementAnswer,
  type ProductionEval,
  type SkillTotals,
} from "@/lib/placement";
import {
  IconArrowRight,
  IconCards,
  IconChart,
  IconCheck,
  IconChevronRight,
  IconClose,
  IconEdit,
  IconMic,
  IconRepeat,
  IconStop,
  IconVolume,
} from "@/components/icons";

const DONT_KNOW = "__dont_know__";
/** Times each listening clip can be played, as in official exams. */
const MAX_PLAYS = 2;
const SPEAKING_MAX_SECONDS = 90;

const START_OPTIONS: { level: PlacementLevel | null; title: string; text: string }[] = [
  { level: null, title: "Nada, empiezo de cero", text: "No hace falta la prueba." },
  { level: "A1", title: "Lo básico", text: "Saludar, presentarme, pedir algo." },
  { level: "A2", title: "Me defiendo", text: "Compras, citas, contar qué hice." },
  { level: "B1", title: "Bastante", text: "Hablo de casi todo, con errores." },
];

const START_TEXT: Record<PlacementLevel, string> = {
  A1: "Empiezas por la base: pronunciación, presentarte, números y las frases del día a día.",
  A2: "Ya te defiendes en lo básico. Toca el Dativ, el pasado hablado (Perfekt) y las subordinadas.",
  B1: "Te comunicas bien. Ahora: Konjunktiv II, pasiva, relativas y Genitiv.",
  B2: "Nivel avanzado: discurso indirecto, conectores, estilo y textos argumentativos.",
};

type Practice = { href: string; label: string; text: string };

const PRACTICE: Record<PlacementSkill | "writing" | "speaking", Practice> = {
  grammar: { href: "/lessons", label: "Gramática", text: "Repasa las lecciones de gramática de tu nivel." },
  vocab: { href: "/flashcards", label: "Tarjetas", text: "Amplía vocabulario con las tarjetas, 10 minutos al día." },
  reading: { href: "/situations", label: "Situaciones", text: "Lee diálogos reales de la vida en Alemania." },
  listening: { href: "/pronunciation", label: "Pronunciación", text: "Entrena el oído: escucha frases y repítelas." },
  writing: {
    href: "/situations",
    label: "Situaciones",
    text: "Escribe en el chat de Situaciones: la IA corrige cada frase.",
  },
  speaking: {
    href: "/pronunciation",
    label: "Pronunciación",
    text: "Habla en voz alta cada día; en Situaciones puedes mandar notas de voz.",
  },
};

const PRIMARY_BTN =
  "flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 py-3.5 text-base font-bold text-stone-950 transition active:scale-[0.98] disabled:opacity-40";
const SECONDARY_BTN =
  "flex w-full items-center justify-center gap-2 rounded-2xl border border-stone-700 py-3 text-sm font-semibold text-stone-300 transition active:scale-[0.98] hover:border-stone-500 disabled:opacity-40";
const EYEBROW = "font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase";

type Phase = "test" | "part1" | "writing" | "speaking" | "result";
type Production = ProductionEval | "skipped" | null;

/** Everything needed to resume the exam after leaving the page. */
interface Progress {
  v: 2;
  phase: Phase;
  start: PlacementLevel;
  level: PlacementLevel;
  ids: string[];
  answers: PlacementAnswer[];
  blocks: BlockResult[];
  outcome: { level: PlacementLevel; mastered: boolean } | null;
  writing: Production;
  speaking: Production;
}

/** Saved in user_metadata, small on purpose (it travels in the session token). */
interface PlacementReport {
  v: 2;
  start: PlacementLevel | null;
  mastered: boolean;
  path: [PlacementLevel, number, number][];
  skills: Record<PlacementSkill, [number, number]> | null;
  writing: string | null;
  speaking: string | null;
}

const storageKey = (userId: string) => `placement-progress:${userId}`;

function loadProgress(userId: string): Progress | null {
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey(userId)) ?? "null");
    return raw?.v === 2 && isPlacementLevel(raw.level) && raw.phase !== "result" ? (raw as Progress) : null;
  } catch {
    return null;
  }
}

function newBlock(level: PlacementLevel) {
  return pickBlock(level).map((q) => q.id);
}

function highestPassed(blocks: BlockResult[]): PlacementLevel | null {
  const passed = blocks.filter(blockPassed).map((b) => PLACEMENT_LEVELS.indexOf(b.level));
  return passed.length ? PLACEMENT_LEVELS[Math.max(...passed)] : null;
}

function evalOf(p: Production): ProductionEval | null {
  return p && p !== "skipped" ? p : null;
}

const LEVEL_NAME: Record<PlacementLevel, string> = {
  A1: "Principiante",
  A2: "Elemental",
  B1: "Intermedio",
  B2: "Intermedio alto",
};

/** A1–B2 as a staircase; the current level is lit, the ones below it tinted. */
function LevelScale({ current }: { current: PlacementLevel | null }) {
  const at = current ? PLACEMENT_LEVELS.indexOf(current) : -1;
  return (
    <div className="grid grid-cols-4 items-end gap-2" role="img" aria-label={current ? `Tu nivel: ${current}` : "Niveles de A1 a B2"}>
      {PLACEMENT_LEVELS.map((level, i) => (
        <div key={level} className="space-y-2">
          <div
            className={`font-display flex justify-center rounded-xl pt-2 text-sm font-bold ${
              i === at
                ? "bg-amber-500 text-stone-950 shadow-lg shadow-amber-500/25"
                : i < at
                  ? "bg-amber-500/20 text-amber-200"
                  : "bg-stone-800/80 text-stone-400"
            }`}
            style={{ height: `${2.5 + i * 1.25}rem` }}
          >
            {level}
          </div>
          <p className={`h-7 text-center text-[11px] leading-tight ${i === at ? "text-amber-300" : "text-stone-500"}`}>
            {LEVEL_NAME[level]}
          </p>
        </div>
      ))}
    </div>
  );
}

function HowStep({ icon, title, meta, text }: { icon: ReactNode; title: string; meta: string; text: string }) {
  return (
    <li className="flex gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-stone-800 text-amber-400">{icon}</span>
      <div className="min-w-0 space-y-0.5">
        <p className="text-sm font-semibold text-stone-100">
          {title} <span className="font-normal text-stone-500">· {meta}</span>
        </p>
        <p className="text-sm leading-relaxed text-stone-400">{text}</p>
      </div>
    </li>
  );
}

function SkillBars({ totals }: { totals: Partial<Record<PlacementSkill, { correct: number; total: number }>> }) {
  return (
    <div className="space-y-2.5">
      {(Object.keys(SKILL_LABEL) as PlacementSkill[]).map((skill) => {
        const t = totals[skill];
        if (!t || t.total === 0) return null;
        const pct = Math.round((t.correct / t.total) * 100);
        return (
          <div key={skill} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-stone-300">{SKILL_LABEL[skill]}</span>
              <span className="font-mono text-stone-400">{pct}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-stone-800">
              <div
                className={`h-full rounded-full ${pct >= 75 ? "bg-emerald-500" : pct >= 50 ? "bg-amber-500" : "bg-rose-500/80"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Intro

function Intro({
  saved,
  report,
  lastLevel,
  lastAt,
  onStart,
  onResume,
  onBeginner,
}: {
  saved: Progress | null;
  report: PlacementReport | null;
  lastLevel: PlacementLevel | null;
  lastAt: string | null;
  onStart: (level: PlacementLevel) => void;
  onResume: () => void;
  onBeginner: () => void;
}) {
  const [choice, setChoice] = useState<PlacementLevel | null | undefined>(undefined);
  const skills = report?.skills
    ? Object.fromEntries(
        Object.entries(report.skills).map(([k, [correct, total]]) => [k, { correct, total }])
      )
    : null;
  const savedStage = saved
    ? saved.phase === "test"
      ? `Parte 1 · bloque ${saved.blocks.length + 1} (${saved.level})`
      : "Parte 2 · expresión escrita y oral"
    : null;

  return (
    <div className="animate-fade-in grid grid-cols-1 gap-6 pb-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
      <div className="min-w-0 space-y-6">
        <section className="overflow-hidden rounded-3xl border border-stone-800 bg-gradient-to-br from-stone-900 via-stone-900/60 to-amber-950/40 p-6 sm:p-8">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_15rem] xl:items-end">
            <div className="space-y-4">
              <p className={EYEBROW}>Examen de nivel · opcional</p>
              <h1 className="font-display text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl">
                ¿Qué nivel de alemán tienes?
              </h1>
              <p className="max-w-md text-stone-400">
                Un examen adaptativo de A1 a B2, al estilo de Goethe y telc. Sabrás tu nivel, tus puntos
                fuertes y por dónde seguir.
              </p>
              <ul className="flex flex-wrap gap-2">
                {["≈ 15 min", "4 destrezas", "Se adapta a ti", "Corrección con IA"].map((chip) => (
                  <li key={chip} className="rounded-full border border-stone-700/80 px-3 py-1 text-xs text-stone-300">
                    {chip}
                  </li>
                ))}
              </ul>
            </div>
            <LevelScale current={lastLevel} />
          </div>
        </section>

        {saved && (
          <section className="flex flex-col gap-4 rounded-2xl border border-amber-500/40 bg-amber-950/30 p-5 sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-amber-100">Tienes un examen a medias</p>
              <p className="text-sm text-amber-200/70">{savedStage}</p>
            </div>
            <button
              onClick={onResume}
              className="flex items-center justify-center gap-2 rounded-2xl bg-amber-500 px-5 py-3 font-bold text-stone-950 transition active:scale-[0.98]"
            >
              Continuar
              <IconArrowRight />
            </button>
          </section>
        )}

        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold">¿Cuánto alemán sabes ahora?</h2>
            <p className="text-sm text-stone-500">El examen empieza ahí y sube o baja según aciertes.</p>
          </div>
          <div className="grid gap-2.5 xl:grid-cols-2">
            {START_OPTIONS.map((o) => {
              const active = choice === o.level;
              return (
                <button
                  key={o.title}
                  onClick={() => setChoice(o.level)}
                  aria-pressed={active}
                  className={`flex items-start gap-3 rounded-2xl border p-4 text-left transition active:scale-[0.99] ${
                    active ? "border-amber-500 bg-amber-500/10" : "border-stone-800 bg-stone-900/40 hover:border-stone-600"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition ${
                      active ? "border-amber-500 bg-amber-500 text-stone-950" : "border-stone-600"
                    }`}
                  >
                    {active && <IconCheck size={12} />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="font-semibold text-stone-100">{o.title}</span>
                      <span className={`shrink-0 font-mono text-[11px] ${active ? "text-amber-300" : "text-stone-500"}`}>
                        {o.level ? `desde ${o.level}` : "sin examen"}
                      </span>
                    </span>
                    <span className="mt-1 block text-sm text-stone-400">{o.text}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {choice === null ? (
          <div className="space-y-2">
            <button onClick={onBeginner} className={PRIMARY_BTN}>
              Empezar la ruta en A1
              <IconArrowRight />
            </button>
            <button onClick={() => onStart("A1")} className={SECONDARY_BTN}>
              Hacer el examen igualmente
            </button>
          </div>
        ) : (
          <button onClick={() => choice && onStart(choice)} disabled={choice === undefined} className={PRIMARY_BTN}>
            {choice === undefined ? "Elige una opción para empezar" : saved ? "Empezar uno nuevo" : "Empezar el examen"}
            {choice !== undefined && <IconArrowRight />}
          </button>
        )}
      </div>

      <aside className="space-y-4 lg:sticky lg:top-8 lg:self-start">
        {lastLevel && (
          <section className="space-y-4 rounded-3xl border border-stone-800 bg-stone-900/50 p-5">
            <div className="flex items-baseline justify-between">
              <p className={EYEBROW}>Tu último resultado</p>
              {lastAt && (
                <p className="font-mono text-xs text-stone-500">
                  {new Date(lastAt).toLocaleDateString("es-ES", { day: "numeric", month: "short" })}
                </p>
              )}
            </div>
            <div className="flex items-center gap-4">
              <span className="font-display text-5xl leading-none font-bold text-amber-400">{lastLevel}</span>
              <div>
                <p className="font-semibold text-stone-100">{LEVEL_NAME[lastLevel]}</p>
                <p className="text-sm text-stone-500">
                  {report?.mastered ? "Has superado todo el examen" : "Tu ruta empieza aquí"}
                </p>
              </div>
            </div>
            {(report?.writing || report?.speaking) && (
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    ["Escrito", report.writing],
                    ["Oral", report.speaking],
                  ] as const
                ).map(([label, level]) => (
                  <div key={label} className="rounded-xl bg-stone-900 px-3 py-2">
                    <p className="text-xs text-stone-500">{label}</p>
                    <p className="font-display text-lg font-bold text-violet-300">{level ?? "—"}</p>
                  </div>
                ))}
              </div>
            )}
            {skills && <SkillBars totals={skills} />}
          </section>
        )}

        <section className="space-y-5 rounded-3xl border border-stone-800 p-5">
          <p className={EYEBROW}>Cómo funciona</p>
          <ol className="space-y-4">
            <HowStep
              icon={<IconCards />}
              title="Comprensión"
              meta="5–10 min"
              text="Gramática, vocabulario, lectura y audio. Sube o baja de nivel según aciertes. Necesitas sonido."
            />
            <HowStep
              icon={<IconMic />}
              title="Expresión"
              meta="5 min · opcional"
              text="Escribes un texto corto y hablas un minuto. La IA lo evalúa como un examinador."
            />
            <HowStep
              icon={<IconChart />}
              title="Resultado"
              meta="al momento"
              text="Tu nivel, un perfil por destrezas y qué practicar. Tu ruta empieza ahí."
            />
          </ol>
          <p className="rounded-2xl bg-stone-900 p-4 text-sm leading-relaxed text-stone-400">
            <span className="font-semibold text-stone-200">Consejo:</span> si no sabes algo, pulsa «No lo
            sé». Adivinar te pondría en un nivel que no es el tuyo. Puedes salir y seguir luego.
          </p>
        </section>
      </aside>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Part 1: questions

function ListeningClip({ text, onUnplayable }: { text: string; onUnplayable: () => void }) {
  const [plays, setPlays] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const left = MAX_PLAYS - plays;

  async function play() {
    setBusy(true);
    setError(null);
    const result = await speakGerman(text);
    setBusy(false);
    if (result.ok) setPlays((n) => n + 1);
    else setError(result.reason);
  }

  return (
    <div className="space-y-3 rounded-2xl border border-stone-800 bg-stone-900/60 p-4">
      <button
        onClick={play}
        disabled={busy || left <= 0}
        className="flex w-full items-center justify-center gap-3 rounded-xl bg-violet-500/15 py-4 text-violet-200 transition active:scale-[0.98] disabled:opacity-40"
      >
        <IconVolume size={22} />
        <span className="font-semibold">
          {busy ? "Reproduciendo…" : plays === 0 ? "Escuchar el audio" : "Escuchar otra vez"}
        </span>
      </button>
      <p className="text-center text-xs text-stone-500">
        {left > 0 ? `Puedes escucharlo ${left === MAX_PLAYS ? "dos veces" : "una vez más"}.` : "Ya no quedan reproducciones."}
      </p>
      {error && (
        <div className="space-y-2 text-center">
          <p className="text-sm text-rose-400">{error}</p>
          <button onClick={onUnplayable} className="text-sm text-stone-300 underline underline-offset-2">
            No puedo oírlo: saltar (no cuenta)
          </button>
        </div>
      )}
    </div>
  );
}

function QuestionView({
  question,
  level,
  blockNumber,
  position,
  size,
  onAnswer,
}: {
  question: PlacementQuestion;
  level: PlacementLevel;
  blockNumber: number;
  position: number;
  size: number;
  onAnswer: (correct: boolean | null) => void;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const choices = useMemo(() => shuffle(question.choices), [question]);

  return (
    <div className="animate-fade-in mx-auto max-w-xl space-y-5 pb-8">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <p className={EYEBROW}>
            Bloque {blockNumber} · {SKILL_LABEL[question.skill]}
          </p>
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-stone-500">
              {position + 1}/{size}
            </span>
            <span className="rounded-full bg-amber-500/15 px-2.5 py-1 font-mono text-xs font-bold text-amber-300">
              {level}
            </span>
          </div>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-stone-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={size}
          aria-valuenow={position}
        >
          <div className="h-full rounded-full bg-amber-500 transition-all" style={{ width: `${(position / size) * 100}%` }} />
        </div>
      </div>

      {question.passage && (
        <blockquote lang="de" className="rounded-2xl border border-stone-800 bg-stone-900/60 p-4 text-[17px] leading-relaxed text-stone-100">
          {question.passage}
        </blockquote>
      )}

      {question.audio && <ListeningClip key={question.id} text={question.audio} onUnplayable={() => onAnswer(null)} />}

      <h2 className="text-xl leading-snug font-semibold">{question.prompt}</h2>

      <div className="space-y-2.5">
        {choices.map((choice) => (
          <button
            key={choice}
            onClick={() => setSelected(choice)}
            aria-pressed={selected === choice}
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
          aria-pressed={selected === DONT_KNOW}
          className={`w-full rounded-2xl border border-dashed px-4 py-3 text-sm transition ${
            selected === DONT_KNOW
              ? "border-stone-400 bg-stone-800 text-stone-200"
              : "border-stone-700 text-stone-500 hover:text-stone-300"
          }`}
        >
          No lo sé
        </button>
      </div>

      <button
        onClick={() => onAnswer(selected === question.choices[0])}
        disabled={selected === null}
        className={PRIMARY_BTN}
      >
        Continuar
      </button>
    </div>
  );
}

function PartOneDone({
  outcome,
  totals,
  onContinue,
  onFinish,
}: {
  outcome: { level: PlacementLevel; mastered: boolean };
  totals: SkillTotals;
  onContinue: () => void;
  onFinish: () => void;
}) {
  return (
    <div className="animate-fade-in mx-auto max-w-xl space-y-6 pb-8">
      <div className="space-y-2">
        <p className={EYEBROW}>Parte 1 completada</p>
        <h1 className="font-display text-3xl leading-tight font-bold">
          Tu comprensión apunta a <span className="text-amber-400">{outcome.level}</span>
        </h1>
      </div>
      <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
        <SkillBars totals={totals} />
      </div>
      <div className="space-y-3 rounded-2xl border border-violet-500/30 bg-violet-950/30 p-5">
        <p className="font-semibold text-stone-100">Parte 2: expresión escrita y oral</p>
        <p className="text-sm text-stone-400">
          Escribe un texto corto y habla un minuto sobre un tema de nivel {outcome.level}. La IA lo
          evalúa con los criterios del MCER y te da correcciones. Unos 5 minutos.
        </p>
        <button onClick={onContinue} className={PRIMARY_BTN}>
          Hacer la parte 2
          <IconArrowRight />
        </button>
      </div>
      <button onClick={onFinish} className={SECONDARY_BTN}>
        Ver mi resultado ya
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Part 2: writing and speaking

async function evaluate(body: Record<string, unknown>): Promise<ProductionEval> {
  const res = await authFetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "placement-eval", ...body }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.eval) throw new Error(data.error ?? "No se pudo evaluar. Inténtalo de nuevo.");
  return data.eval as ProductionEval;
}

function TaskCard({ eyebrow, task, unit }: { eyebrow: string; task: ProductionTask; unit: string }) {
  return (
    <div className="space-y-3">
      <p className={EYEBROW}>{eyebrow}</p>
      <h1 className="text-2xl leading-snug font-bold">{task.prompt}</h1>
      <ul className="space-y-1.5 text-sm text-stone-300">
        {task.points.map((p) => (
          <li key={p} className="flex gap-2">
            <span className="text-amber-400">·</span>
            {p}
          </li>
        ))}
      </ul>
      <p className="text-xs text-stone-500">
        Orientativo: unos {task.target} {unit}.
      </p>
    </div>
  );
}

const SCORE_LABEL: Record<keyof ProductionEval["scores"], string> = {
  task: "Tarea",
  grammar: "Gramática",
  vocabulary: "Vocabulario",
  coherence: "Coherencia",
};

function EvalCard({ result }: { result: ProductionEval }) {
  return (
    <div className="space-y-4 rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
      <div className="flex items-center gap-4">
        <span className="font-display animate-pop text-5xl font-bold text-amber-400">{result.level}</span>
        <p className="text-sm text-stone-300">{result.summary}</p>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-2">
        {(Object.keys(SCORE_LABEL) as (keyof ProductionEval["scores"])[]).map((k) => (
          <div key={k} className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-stone-400">{SCORE_LABEL[k]}</span>
              <span className="font-mono text-stone-500">{result.scores[k]}/5</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-stone-800">
              <div className="h-full rounded-full bg-violet-400" style={{ width: `${(result.scores[k] / 5) * 100}%` }} />
            </div>
          </div>
        ))}
      </div>
      {result.strengths.length > 0 && (
        <ul className="space-y-1 text-sm text-emerald-300/90">
          {result.strengths.map((s) => (
            <li key={s} className="flex gap-2">
              <IconCheck size={14} className="mt-1 shrink-0" />
              {s}
            </li>
          ))}
        </ul>
      )}
      {result.corrections.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold tracking-wide text-stone-400 uppercase">Correcciones</p>
          {result.corrections.map((c) => (
            <div key={c.original} className="space-y-0.5 text-sm">
              <p lang="de" className="text-rose-300/80 line-through decoration-rose-400/60">
                {c.original}
              </p>
              <p lang="de" className="text-emerald-300">
                {c.corrected}
              </p>
              {c.explanation && <p className="text-xs text-stone-500">{c.explanation}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function WritingStep({
  level,
  result,
  locale,
  onResult,
  onNext,
}: {
  level: PlacementLevel;
  result: ProductionEval | null;
  locale: string;
  onResult: (r: ProductionEval | "skipped") => void;
  onNext: () => void;
}) {
  const task = WRITING_TASKS[level];
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const words = draft.trim().split(/\s+/).filter(Boolean).length;

  async function submit() {
    setPending(true);
    setError(null);
    try {
      onResult(await evaluate({ mode: "writing", level, answer: draft, locale }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo evaluar.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="animate-fade-in mx-auto max-w-xl space-y-5 pb-8">
      <TaskCard eyebrow="Parte 2 · Expresión escrita" task={task} unit="palabras" />

      {result ? (
        <>
          <EvalCard result={result} />
          <button onClick={onNext} className={PRIMARY_BTN}>
            Siguiente: expresión oral
            <IconArrowRight />
          </button>
        </>
      ) : (
        <>
          <div className="space-y-1.5">
            <textarea
              lang="de"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={8}
              maxLength={2000}
              spellCheck={false}
              autoCorrect="off"
              autoCapitalize="sentences"
              placeholder="Schreib hier auf Deutsch…"
              className="w-full rounded-2xl border border-stone-700 bg-stone-900/60 p-4 text-base leading-relaxed text-stone-100 outline-none placeholder:text-stone-600 focus:border-amber-500"
            />
            <p className={`text-right font-mono text-xs ${words >= task.target ? "text-emerald-400" : "text-stone-500"}`}>
              {words} / ~{task.target} palabras
            </p>
          </div>
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <button onClick={submit} disabled={pending || words < 3} className={PRIMARY_BTN}>
            {pending ? "Evaluando…" : "Evaluar mi texto"}
          </button>
          <button onClick={() => onResult("skipped")} disabled={pending} className={SECONDARY_BTN}>
            Saltar esta parte
          </button>
        </>
      )}
    </div>
  );
}

function SpeakingStep({
  level,
  result,
  locale,
  onResult,
}: {
  level: PlacementLevel;
  result: ProductionEval | null;
  locale: string;
  onResult: (r: ProductionEval | "skipped") => void;
}) {
  const task = SPEAKING_TASKS[level];
  const [take, setTake] = useState<VoiceResult | null>(null);
  const [startedAt, setStartedAt] = useState(0);
  const [now, setNow] = useState(0);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const onDone = useCallback((r: VoiceResult) => {
    if (r.text) setTake(r);
  }, []);
  const voice = useVoiceRecorder(onDone, SPEAKING_MAX_SECONDS);
  const recording = voice.status === "recording";
  const elapsed = Math.max(0, Math.floor((now - startedAt) / 1000));

  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [recording]);

  function toggle() {
    if (recording) {
      voice.stop();
      return;
    }
    setTake(null);
    setError(null);
    setStartedAt(Date.now());
    voice.start();
  }

  async function submit() {
    if (!take) return;
    setPending(true);
    setError(null);
    try {
      onResult(await evaluate({ mode: "speaking", level, answer: take.text, seconds: take.seconds, locale }));
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo evaluar.");
    } finally {
      setPending(false);
    }
  }

  if (result) {
    return (
      <div className="animate-fade-in mx-auto max-w-xl space-y-5 pb-8">
        <TaskCard eyebrow="Parte 2 · Expresión oral" task={task} unit="segundos" />
        <EvalCard result={result} />
      </div>
    );
  }

  return (
    <div className="animate-fade-in mx-auto max-w-xl space-y-5 pb-8">
      <TaskCard eyebrow="Parte 2 · Expresión oral" task={task} unit="segundos" />

      <div className="flex flex-col items-center gap-3 rounded-2xl border border-stone-800 bg-stone-900/50 p-6">
        <button
          onClick={toggle}
          disabled={voice.status === "transcribing" || pending}
          aria-label={recording ? "Parar la grabación" : "Empezar a grabar"}
          className={`flex h-20 w-20 items-center justify-center rounded-full transition active:scale-95 disabled:opacity-40 ${
            recording ? "animate-pulse bg-rose-500 text-white" : "bg-amber-500 text-stone-950"
          }`}
        >
          {recording ? <IconStop size={28} /> : <IconMic size={30} />}
        </button>
        <p className="text-sm text-stone-400">
          {recording
            ? `Grabando… ${elapsed} s · toca para parar`
            : voice.status === "transcribing"
              ? "Escuchándote…"
              : take
                ? "Toca para grabar de nuevo"
                : "Toca para empezar a hablar"}
        </p>
        {recording && (
          <p className="font-mono text-xs text-stone-500">Máximo {SPEAKING_MAX_SECONDS} s</p>
        )}
      </div>

      {(voice.error || error) && <p className="text-sm text-rose-400">{voice.error ?? error}</p>}

      {take && !recording && (
        <div className="space-y-2 rounded-2xl border border-stone-800 bg-stone-900/40 p-4">
          <p className="text-xs text-stone-500">Esto es lo que se ha entendido ({Math.round(take.seconds)} s):</p>
          <p lang="de" className="text-stone-200">
            {take.text}
          </p>
        </div>
      )}

      <p className="text-xs text-stone-500">
        Se evalúan gramática, vocabulario y fluidez a partir de lo que se entiende, no tu acento.
      </p>

      <button onClick={submit} disabled={!take || pending || recording} className={PRIMARY_BTN}>
        {pending ? "Evaluando…" : "Evaluar mi respuesta"}
      </button>
      <button onClick={() => onResult("skipped")} disabled={pending || recording} className={SECONDARY_BTN}>
        Saltar esta parte
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Result

function ResultView({ progress, onRestart }: { progress: Progress; onRestart: () => void }) {
  const router = useRouter();
  const outcome = progress.outcome!;
  const totals = skillTotals(progress.blocks);
  const known = highestPassed(progress.blocks);
  const writing = evalOf(progress.writing);
  const speaking = evalOf(progress.speaking);
  const rank = (level: string) => PRODUCTION_LEVELS.indexOf(level as (typeof PRODUCTION_LEVELS)[number]);

  const tips: Practice[] = [];
  const weak = weakestSkill(totals);
  if (weak) tips.push(PRACTICE[weak]);
  if (writing && rank(writing.level) < rank(outcome.level)) tips.push(PRACTICE.writing);
  if (speaking && rank(speaking.level) < rank(outcome.level)) tips.push(PRACTICE.speaking);
  const uniqueTips = tips.filter((t, i) => tips.findIndex((o) => o.text === t.text) === i);

  return (
    <div className="animate-fade-in grid grid-cols-1 gap-6 pb-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10">
      <div className="min-w-0 space-y-6">
        <section className="overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-br from-amber-950/70 via-stone-900/70 to-stone-900/30 p-6 sm:p-8">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_15rem] xl:items-end">
            <div className="space-y-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-amber-300/80 uppercase">
                {outcome.mastered ? "Has superado todo el examen" : "Tu resultado · empiezas en"}
              </p>
              <div className="flex items-end gap-4">
                <span className="font-display animate-pop text-7xl leading-none font-bold text-amber-400 sm:text-8xl">
                  {outcome.level}
                </span>
                <span className="pb-2 text-lg font-semibold text-stone-200">{LEVEL_NAME[outcome.level]}</span>
              </div>
              <p className="max-w-md text-stone-300">
                {outcome.mastered
                  ? "Has acertado casi todo, incluso en B2. Repasa B2 para pulir los detalles."
                  : START_TEXT[outcome.level]}
              </p>
              <p className="text-sm text-stone-400">
                {outcome.mastered
                  ? "Nivel que ya dominas: B2"
                  : known
                    ? `Nivel que ya dominas: ${known}`
                    : "Empiezas desde la base: perfecto para construir bien."}
              </p>
            </div>
            <LevelScale current={outcome.level} />
          </div>
        </section>

        <section className="space-y-3 rounded-3xl border border-stone-800 bg-stone-900/50 p-5">
          <p className="font-display text-lg font-bold">Tu perfil</p>
          <SkillBars totals={totals} />
          {(writing || speaking) && (
            <div className="grid grid-cols-2 gap-2 border-t border-stone-800 pt-4">
              {(
                [
                  ["Expresión escrita", writing],
                  ["Expresión oral", speaking],
                ] as const
              ).map(([label, result]) => (
                <div key={label} className="rounded-xl bg-stone-900 px-3 py-2.5">
                  <p className="text-xs text-stone-500">{label}</p>
                  <p className="font-display text-2xl font-bold text-violet-300">{result?.level ?? "—"}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="space-y-2.5">
          <p className="font-display text-lg font-bold">Qué practicar</p>
          {uniqueTips.length ? (
            uniqueTips.map((t) => (
              <Link
                key={t.text}
                href={t.href}
                className="flex items-center gap-3 rounded-2xl border border-stone-800 bg-stone-900/40 p-4 transition hover:border-stone-600"
              >
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-stone-100">{t.label}</span>
                  <span className="block text-sm text-stone-400">{t.text}</span>
                </span>
                <IconArrowRight className="shrink-0 text-stone-500" />
              </Link>
            ))
          ) : (
            <p className="text-sm text-stone-400">
              Vas equilibrado en todas las destrezas. Sigue la ruta desde {outcome.level}.
            </p>
          )}
        </section>

        <div className="space-y-2">
          <button onClick={() => router.push("/learn")} className={PRIMARY_BTN}>
            Empezar en {outcome.level}
            <IconArrowRight />
          </button>
          <p className="text-center text-xs text-stone-500">Los niveles anteriores siguen abiertos por si quieres repasar.</p>
        </div>
      </div>

      <aside className="space-y-4 lg:sticky lg:top-8 lg:self-start">
        <section className="space-y-3 rounded-3xl border border-stone-800 p-5">
          <p className={EYEBROW}>Recorrido del examen</p>
          {progress.blocks.map((b, i) => {
            const { correct, scored } = blockScore(b.answers);
            const passed = blockPassed(b);
            return (
              <div key={`${b.level}-${i}`} className="flex items-center gap-3 text-sm">
                <span className="w-8 font-mono font-bold text-stone-300">{b.level}</span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-stone-800">
                  <div
                    className={`h-full rounded-full ${passed ? "bg-emerald-500" : "bg-rose-500/70"}`}
                    style={{ width: `${scored ? (correct / scored) * 100 : 0}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-stone-400">
                  {correct}/{scored}
                </span>
                <span className={passed ? "text-emerald-400" : "text-stone-600"}>
                  {passed ? <IconCheck size={14} /> : <IconClose size={14} />}
                </span>
              </div>
            );
          })}
          <p className="pt-1 text-xs text-stone-500">Se aprueba un nivel con el 75% de aciertos.</p>
        </section>

        {(writing || speaking) && (
          <details className="group rounded-3xl border border-stone-800 p-5">
            <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-stone-100">
              <IconEdit size={16} />
              <span className="flex-1">Correcciones de tu texto y tu voz</span>
              <IconChevronRight size={16} className="text-stone-500 transition group-open:rotate-90" />
            </summary>
            <div className="mt-4 space-y-4">
              {writing && <EvalCard result={writing} />}
              {speaking && <EvalCard result={speaking} />}
            </div>
          </details>
        )}

        <button
          onClick={onRestart}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-stone-800 py-3 text-sm text-stone-400 transition hover:border-stone-600 hover:text-stone-200"
        >
          <IconRepeat size={14} />
          Repetir el examen
        </button>
      </aside>
    </div>
  );
}

// ---------------------------------------------------------------------------

function buildReport(p: Progress): PlacementReport {
  const totals = skillTotals(p.blocks);
  return {
    v: 2,
    start: p.start,
    mastered: p.outcome?.mastered ?? false,
    path: p.blocks.map((b) => {
      const { correct, scored } = blockScore(b.answers);
      return [b.level, correct, scored];
    }),
    skills: Object.fromEntries(
      Object.entries(totals).map(([k, t]) => [k, [t.correct, t.total]])
    ) as PlacementReport["skills"],
    writing: evalOf(p.writing)?.level ?? null,
    speaking: evalOf(p.speaking)?.level ?? null,
  };
}

function PlacementContent() {
  const { user } = useAuth();
  const { locale } = useT();
  const router = useRouter();
  const userId = user!.id;
  const meta = user?.user_metadata ?? {};
  const lastLevel = isPlacementLevel(meta.placement_level) ? meta.placement_level : null;
  const lastReport = meta.placement_report?.v === 2 ? (meta.placement_report as PlacementReport) : null;

  const [saved, setSaved] = useState(() => loadProgress(userId));
  const [progress, setProgress] = useState<Progress | null>(null);
  const [saveError, setSaveError] = useState(false);
  const savedFor = useRef<Progress | null>(null);

  // Keep the exam across reloads and visits until it ends.
  useEffect(() => {
    if (!progress) return;
    if (progress.phase === "result") localStorage.removeItem(storageKey(userId));
    else localStorage.setItem(storageKey(userId), JSON.stringify(progress));
  }, [progress, userId]);

  useEffect(() => {
    if (progress?.phase !== "result" || !progress.outcome || savedFor.current === progress) return;
    savedFor.current = progress;
    getSupabaseBrowserClient()
      .auth.updateUser({
        data: {
          placement_level: progress.outcome.level,
          placement_at: new Date().toISOString(),
          placement_report: buildReport(progress),
        },
      })
      .then(({ error }) => setSaveError(Boolean(error)));
  }, [progress]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [progress?.phase, progress?.answers.length]);

  function start(level: PlacementLevel) {
    setProgress({
      v: 2,
      phase: "test",
      start: level,
      level,
      ids: newBlock(level),
      answers: [],
      blocks: [],
      outcome: null,
      writing: null,
      speaking: null,
    });
  }

  async function beginner() {
    const { error } = await getSupabaseBrowserClient().auth.updateUser({
      data: {
        placement_level: "A1",
        placement_at: new Date().toISOString(),
        placement_report: { v: 2, start: null, mastered: false, path: [], skills: null, writing: null, speaking: null },
      },
    });
    if (error) setSaveError(true);
    localStorage.removeItem(storageKey(userId));
    router.push("/learn");
  }

  function answer(correct: boolean | null) {
    if (!progress) return;
    const q = findQuestion(progress.level, progress.ids[progress.answers.length]);
    if (!q) return;
    const answers = [...progress.answers, { id: q.id, skill: q.skill, correct }];
    if (answers.length < progress.ids.length) {
      setProgress({ ...progress, answers });
      return;
    }
    const blocks = [...progress.blocks, { level: progress.level, answers }];
    const out = placementStep(blocks, progress.start);
    if (out.done) {
      setProgress({
        ...progress,
        blocks,
        answers: [],
        ids: [],
        phase: "part1",
        outcome: { level: out.level, mastered: out.mastered },
      });
    } else {
      setProgress({ ...progress, blocks, answers: [], level: out.nextLevel, ids: newBlock(out.nextLevel) });
    }
  }

  if (!progress) {
    return (
      <>
        <Intro
          saved={saved}
          report={lastReport}
          lastLevel={lastLevel}
          lastAt={typeof meta.placement_at === "string" ? meta.placement_at : null}
          onStart={start}
          onResume={() => saved && setProgress(saved)}
          onBeginner={beginner}
        />
        {saveError && <p className="text-center text-sm text-rose-400">No se pudo guardar. Inténtalo de nuevo.</p>}
      </>
    );
  }

  if (progress.phase === "test") {
    const question = findQuestion(progress.level, progress.ids[progress.answers.length]);
    if (!question) {
      // The bank changed since this exam was saved: start the block again.
      return (
        <div className="mx-auto max-w-xl space-y-4">
          <p className="text-stone-300">El examen se ha actualizado desde que lo empezaste.</p>
          <button onClick={() => start(progress.start)} className={PRIMARY_BTN}>
            Empezar de nuevo
          </button>
        </div>
      );
    }
    return (
      <QuestionView
        key={`${progress.blocks.length}-${question.id}`}
        question={question}
        level={progress.level}
        blockNumber={progress.blocks.length + 1}
        position={progress.answers.length}
        size={progress.ids.length}
        onAnswer={answer}
      />
    );
  }

  const outcome = progress.outcome!;

  if (progress.phase === "part1") {
    return (
      <PartOneDone
        outcome={outcome}
        totals={skillTotals(progress.blocks)}
        onContinue={() => setProgress({ ...progress, phase: "writing" })}
        onFinish={() => setProgress({ ...progress, phase: "result" })}
      />
    );
  }

  if (progress.phase === "writing") {
    return (
      <WritingStep
        level={outcome.level}
        result={evalOf(progress.writing)}
        locale={locale}
        onResult={(r) =>
          setProgress(r === "skipped" ? { ...progress, writing: r, phase: "speaking" } : { ...progress, writing: r })
        }
        onNext={() => setProgress({ ...progress, phase: "speaking" })}
      />
    );
  }

  if (progress.phase === "speaking") {
    const done = evalOf(progress.speaking);
    return (
      <>
        <SpeakingStep
          level={outcome.level}
          result={done}
          locale={locale}
          onResult={(r) =>
            setProgress(r === "skipped" ? { ...progress, speaking: r, phase: "result" } : { ...progress, speaking: r })
          }
        />
        {done && (
          <div className="mx-auto max-w-xl pb-8">
            <button onClick={() => setProgress({ ...progress, phase: "result" })} className={PRIMARY_BTN}>
              Ver mi resultado
              <IconArrowRight />
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <>
      <ResultView
        progress={progress}
        onRestart={() => {
          setSaved(null);
          setProgress(null);
        }}
      />
      {saveError && (
        <p className="mx-auto max-w-xl pb-8 text-sm text-rose-400">
          No se pudo guardar el resultado. Puedes empezar igualmente en {outcome.level}.
        </p>
      )}
    </>
  );
}

export default function PlacementPage() {
  return (
    <RequireAuth>
      <PlacementContent />
    </RequireAuth>
  );
}
