import Link from "next/link";
import { isStepUnlocked, type LevelSummary } from "@/lib/data/path";
import type { PathStep } from "@/lib/types/database";
import { IconArrowRight, IconCheck, IconFlame, IconLock } from "@/components/icons";

export function LearnHeader() {
  return (
    <header>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
        Tu ruta
      </p>
      <h1 className="font-display text-4xl font-bold leading-none tracking-tight">
        Aprender
      </h1>
    </header>
  );
}

export function StatsCard({
  streak,
  xp,
  goal,
}: {
  streak: number;
  xp: number;
  goal: number;
}) {
  const reached = xp >= goal;
  const active = streak > 0;
  return (
    <div
      className={`space-y-5 rounded-2xl border p-5 ${
        active
          ? "border-amber-500/30 bg-gradient-to-br from-amber-950/60 to-amber-950/10"
          : "border-stone-800 bg-stone-900/50"
      }`}
    >
      <div className="flex items-center gap-4">
        <span
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${
            active ? "bg-amber-500/15 text-amber-400" : "bg-stone-800 text-stone-600"
          }`}
        >
          <IconFlame size={30} />
        </span>
        <div>
          <p className="font-display text-4xl leading-none font-bold">{streak}</p>
          <p className="mt-1 font-mono text-[11px] tracking-[0.2em] text-stone-400 uppercase">
            {streak === 1 ? "día" : "días"} seguidos
          </p>
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <span className="font-mono text-[11px] tracking-[0.2em] text-stone-400 uppercase">
            {reached ? "Meta cumplida" : "Meta de hoy"}
          </span>
          <span className="font-mono text-xs text-stone-300">
            {Math.min(xp, goal)}/{goal} XP
          </span>
        </div>
        <div className="h-2.5 overflow-hidden rounded-full bg-stone-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${reached ? "bg-emerald-400" : "bg-amber-500"}`}
            style={{ width: `${Math.min(xp / goal, 1) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-stone-500">
          {reached
            ? "Racha asegurada por hoy."
            : active
              ? "Completa la meta para mantener tu racha."
              : "Completa la meta de hoy para empezar tu racha."}
        </p>
      </div>
    </div>
  );
}

export function ReviewBanner({ due }: { due: number }) {
  return (
    <Link
      href="/practice"
      className="group block space-y-4 rounded-2xl border border-sky-500/30 bg-gradient-to-br from-sky-950/60 to-sky-950/10 p-5 transition hover:border-sky-400/60"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300/80">
        Repaso del día
      </p>
      <div className="flex items-baseline gap-2">
        <span className="font-display text-5xl leading-none font-bold text-sky-100">{due}</span>
        <span className="text-sm text-sky-200/70">
          tarjeta{due === 1 ? "" : "s"} · ~3 min
        </span>
      </div>
      <span className="flex items-center justify-center gap-2 rounded-xl bg-sky-400 py-2.5 text-sm font-bold tracking-wide text-sky-950 uppercase transition group-hover:bg-sky-300">
        Repasar
        <IconArrowRight className="transition group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export function ContinueCard({
  step,
  number,
  fresh,
}: {
  step: PathStep;
  number: number;
  fresh: boolean;
}) {
  const isExam = step.step_type === "exam";
  return (
    <Link
      href={`/learn/${step.slug}`}
      className="group relative block overflow-hidden rounded-2xl bg-amber-500 p-5 text-stone-950 transition active:scale-[0.99]"
    >
      <span
        aria-hidden
        className="font-display pointer-events-none absolute -right-2 -bottom-6 text-[8rem] leading-none font-bold text-stone-950/10 select-none"
      >
        {String(number).padStart(2, "0")}
      </span>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-950/70">
        {fresh ? "Empieza aquí" : "Continuar"} · {step.level}
      </p>
      <p className="font-display mt-2 max-w-[85%] text-2xl leading-tight font-bold">
        {step.title}
      </p>
      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-amber-200">
        {isExam ? "Hacer el examen" : "Empezar lección"}
        <IconArrowRight className="transition group-hover:translate-x-0.5" />
      </p>
    </Link>
  );
}

export function LevelTabs({
  levels,
  active,
  onSelect,
}: {
  levels: LevelSummary[];
  active: string;
  onSelect: (level: string) => void;
}) {
  return (
    <div role="tablist" className="flex gap-6 overflow-x-auto border-b border-stone-800">
      {levels.map((l) => {
        const selected = active === l.level;
        return (
          <button
            key={l.level}
            role="tab"
            aria-selected={selected}
            disabled={!l.available}
            onClick={() => onSelect(l.level)}
            className={`-mb-px shrink-0 border-b-2 pb-3 text-left transition ${
              !l.available
                ? "cursor-not-allowed border-transparent text-stone-700"
                : selected
                  ? "border-amber-500 text-stone-100"
                  : "border-transparent text-stone-500 hover:text-stone-300"
            }`}
          >
            <span className="font-display block text-2xl leading-none font-bold">
              {l.level}
            </span>
            <span className="font-mono text-[10px] tracking-wide">
              {l.available ? `${l.percent}%` : "pronto"}
            </span>
          </button>
        );
      })}
    </div>
  );
}

function StepNode({
  done,
  next,
  unlocked,
  isExam,
}: {
  done: boolean;
  next: boolean;
  unlocked: boolean;
  isExam: boolean;
}) {
  const shape = isExam ? "rounded-md" : "rounded-full";
  const base = `relative z-10 flex h-9 w-9 shrink-0 items-center justify-center ${shape}`;
  if (done) {
    return (
      <span className={`${base} bg-emerald-500 text-emerald-950`}>
        <IconCheck size={18} />
      </span>
    );
  }
  if (next) {
    return (
      <span className={`${base} bg-amber-500 text-stone-950 pulse-ring`}>
        <IconArrowRight size={18} />
      </span>
    );
  }
  return (
    <span
      className={`${base} border border-dashed ${
        unlocked ? "border-stone-500 text-stone-400" : "border-stone-700 text-stone-600"
      } bg-stone-950`}
    >
      <IconLock size={15} />
    </span>
  );
}

export function StepTimeline({
  level,
  completed,
}: {
  level: LevelSummary;
  completed: Set<string>;
}) {
  return (
    <ol className="relative">
      {/* Continuous rail behind the nodes */}
      <span
        aria-hidden
        className="absolute top-4 bottom-4 left-[17px] w-px bg-stone-800"
      />
      {level.steps.map((step, i) => {
        const done = completed.has(step.id);
        const unlocked = isStepUnlocked(level.steps, i, completed);
        const next = unlocked && !done;
        const isExam = step.step_type === "exam";

        const body = (
          <div className="flex items-start gap-4 py-3">
            <StepNode done={done} next={next} unlocked={unlocked} isExam={isExam} />
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="font-mono text-[10px] tracking-[0.18em] text-stone-600 uppercase">
                {isExam ? "Examen" : `Paso ${String(i + 1).padStart(2, "0")}`}
                {" · "}
                {isExam ? "10 preguntas" : step.topic}
              </p>
              <p
                className={`font-display text-lg leading-snug font-bold ${
                  unlocked ? "text-stone-100" : "text-stone-600"
                }`}
              >
                {step.title}
              </p>
              {next && (
                <p className="mt-1 text-xs text-amber-400">
                  {isExam ? "Listo para el examen" : "Siguiente · ~4 min"}
                </p>
              )}
            </div>
          </div>
        );

        return (
          <li key={step.id}>
            {unlocked ? (
              <Link
                href={`/learn/${step.slug}`}
                className="block rounded-xl transition hover:bg-stone-900/60 active:bg-stone-900"
              >
                {body}
              </Link>
            ) : (
              <div aria-disabled>{body}</div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
