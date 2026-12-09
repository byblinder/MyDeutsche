import Link from "next/link";
import { isStepUnlocked, type LevelSummary } from "@/lib/data/path";
import type { PathStep } from "@/lib/types/database";
import { IconArrowRight, IconCheck, IconFlame, IconLock } from "@/components/icons";

export function LearnHeader({
  streak,
  xp,
  goal,
}: {
  streak: number;
  xp: number;
  goal: number;
}) {
  const reached = xp >= goal;
  return (
    <header className="space-y-5">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
          Tu ruta
        </p>
        <h1 className="font-display text-4xl font-semibold leading-none tracking-tight">
          Aprender
        </h1>
      </div>
      <div className="flex items-center gap-5 border-y border-stone-800 py-3">
        <div className="flex items-center gap-2">
          <IconFlame size={20} className={streak > 0 ? "text-amber-400" : "text-stone-600"} />
          <p className="text-sm">
            <span className="font-semibold">{streak}</span>{" "}
            <span className="text-stone-500">{streak === 1 ? "día" : "días"} seguidos</span>
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex justify-between font-mono text-[11px] text-stone-500">
            <span>{reached ? "Meta de hoy cumplida" : "Meta de hoy"}</span>
            <span>
              {Math.min(xp, goal)}/{goal} XP
            </span>
          </div>
          <div className="h-1 overflow-hidden bg-stone-800">
            <div
              className={`h-full transition-all duration-500 ${reached ? "bg-emerald-400" : "bg-amber-500"}`}
              style={{ width: `${Math.min(xp / goal, 1) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}

export function ReviewBanner({ due }: { due: number }) {
  return (
    <Link
      href="/practice"
      className="group flex items-center gap-4 border-l-2 border-sky-400 bg-sky-950/20 py-3 pr-4 pl-4 transition hover:bg-sky-950/40"
    >
      <div className="flex-1">
        <p className="text-sm font-semibold text-sky-100">Repaso del día</p>
        <p className="font-mono text-xs text-sky-300/70">
          {due} tarjeta{due === 1 ? "" : "s"} · 3 min
        </p>
      </div>
      <IconArrowRight className="text-sky-300 transition group-hover:translate-x-0.5" />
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
        className="font-display pointer-events-none absolute -right-2 -bottom-6 text-[8rem] leading-none font-semibold text-stone-950/10 select-none"
      >
        {String(number).padStart(2, "0")}
      </span>
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-950/70">
        {fresh ? "Empieza aquí" : "Continuar"} · {step.level}
      </p>
      <p className="font-display mt-2 max-w-[85%] text-2xl leading-tight font-semibold">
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
            <span className="font-display block text-2xl leading-none font-semibold">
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
                className={`font-display text-lg leading-snug font-semibold ${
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
