"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import RequireAuth from "@/components/RequireAuth";
import DonutChart from "@/components/DonutChart";
import PageHeader from "@/components/PageHeader";
import TopicIcon from "@/components/TopicIcon";
import { IconArrowRight } from "@/components/icons";
import {
  getGrammarReview,
  getVocabReview,
  type GrammarCategoryStats,
  type GrammarReview,
  type VocabCategoryStats,
  type VocabReview,
} from "@/lib/data/review";
import {
  MASTERY_META,
  STARTED_LEVELS,
  type MasteryLevel,
} from "@/lib/mastery";

type Tab = "grammar" | "vocab";

const ARTICLE_CLASS: Record<string, string> = {
  der: "text-sky-400",
  die: "text-rose-400",
  das: "text-emerald-400",
};

function MasteryPill({ mastery }: { mastery: MasteryLevel }) {
  const meta = MASTERY_META[mastery];
  return (
    <span className={`flex items-center gap-1.5 text-xs ${meta.textClass}`}>
      <span className={`h-2 w-2 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </span>
  );
}

function MasteryLegend({ counts }: { counts: Record<MasteryLevel, number> }) {
  return (
    <ul className="space-y-2">
      {STARTED_LEVELS.map((level) => (
        <li key={level} className="flex items-center justify-between text-sm">
          <MasteryPill mastery={level} />
          <span className="font-semibold text-stone-300">{counts[level]}</span>
        </li>
      ))}
    </ul>
  );
}

function MasteryBar({ levels }: { levels: MasteryLevel[] }) {
  const total = levels.length;
  return (
    <div className="flex h-1.5 gap-px overflow-hidden rounded-full bg-stone-800">
      {STARTED_LEVELS.map((level) => {
        const n = levels.filter((l) => l === level).length;
        return n > 0 ? (
          <div
            key={level}
            className={MASTERY_META[level].dotClass}
            style={{ width: `${(n / total) * 100}%` }}
          />
        ) : null;
      })}
    </div>
  );
}

function CategoryHeader({
  topic,
  title,
  subtitle,
  levels,
  open,
}: {
  topic: string;
  title: string;
  subtitle: string;
  levels: MasteryLevel[];
  open: boolean;
}) {
  const started = levels.filter((l) => l !== "sin_empezar").length;
  return (
    <div className="flex w-full items-center gap-4 p-4 text-left">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
        <TopicIcon topic={topic} size={22} />
      </span>
      <div className="min-w-0 flex-1 space-y-2">
        <div className="flex items-baseline justify-between gap-3">
          <p className="truncate font-semibold">{title}</p>
          <span className="shrink-0 font-mono text-xs text-stone-500">
            {started}/{levels.length}
          </span>
        </div>
        <MasteryBar levels={levels} />
        <p className="text-xs text-stone-500">{subtitle}</p>
      </div>
      <span className={`text-stone-500 transition ${open ? "rotate-180" : ""}`}>▾</span>
    </div>
  );
}

function StatsHeader({
  title,
  learned,
  toLearn,
  masteryCounts,
  practiceHref,
}: {
  title: string;
  learned: number;
  toLearn: number;
  masteryCounts: Record<MasteryLevel, number>;
  practiceHref: string;
}) {
  const donutSegments = STARTED_LEVELS.map((level) => ({
    value: masteryCounts[level],
    colorClass: MASTERY_META[level].strokeClass,
  }));
  const total = learned + toLearn;
  const percent = total > 0 ? Math.round((learned / total) * 100) : 0;

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/60 to-amber-950/10 p-6">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/80">
            {title} aprendidos
          </p>
          <div className="mt-2 flex items-baseline gap-3">
            <span className="font-display text-6xl leading-none font-bold">{learned}</span>
            <span className="text-sm text-stone-400">
              de {total} · {percent}%
            </span>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-stone-800">
            <div
              className="h-full rounded-full bg-amber-500 transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-stone-400">
            {toLearn} por aprender. Progresas más rápido practicando a diario.
          </p>
        </div>
        <Link
          href={practiceHref}
          className="group flex items-center justify-center gap-2 rounded-xl bg-amber-500 py-2.5 text-sm font-bold tracking-wide text-stone-950 uppercase transition hover:bg-amber-400"
        >
          Practicar ahora
          <IconArrowRight className="transition group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="flex items-center gap-6 rounded-2xl border border-stone-800 bg-stone-900/50 p-6">
        <DonutChart
          segments={donutSegments}
          size={150}
          strokeWidth={14}
          centerLabel={String(learned)}
          centerSubLabel="aprendidos"
        />
        <div className="min-w-0 flex-1">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
            Dominio de {title.toLowerCase()}
          </p>
          <MasteryLegend counts={masteryCounts} />
        </div>
      </div>
    </div>
  );
}

function GrammarCategoryRow({ category }: { category: GrammarCategoryStats }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-stone-800 bg-stone-900/40">
      <button
        onClick={() => setOpen((o) => !o)}
        className="block w-full"
      >
        <CategoryHeader
          topic={category.topic}
          title={category.topic}
          subtitle={`${category.lessons.length} ${category.lessons.length === 1 ? "lección" : "lecciones"}`}
          levels={category.lessons.map((l) => l.mastery)}
          open={open}
        />
      </button>
      {open && (
        <div className="space-y-1 border-t border-stone-800 p-2">
          {category.lessons.map(({ lesson, mastery }) => (
            <Link
              key={lesson.id}
              href={`/lessons/${lesson.slug}`}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-stone-800/60"
            >
              <span>
                {lesson.title}{" "}
                <span className="text-xs text-stone-500">· {lesson.level}</span>
              </span>
              <MasteryPill mastery={mastery} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function VocabCategoryRow({ category }: { category: VocabCategoryStats }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl border border-stone-800 bg-stone-900/40">
      <button
        onClick={() => setOpen((o) => !o)}
        className="block w-full"
      >
        <CategoryHeader
          topic={category.deck.topic ?? ""}
          title={category.deck.title}
          subtitle={`${category.cards.length} ${category.cards.length === 1 ? "palabra" : "palabras"} · ${category.deck.level}`}
          levels={category.cards.map((c) => c.mastery)}
          open={open}
        />
      </button>
      {open && (
        <div className="space-y-1 border-t border-stone-800 p-2">
          {category.cards.map(({ card, mastery }) => (
            <div
              key={card.id}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm"
            >
              <span>
                {card.article && (
                  <span className={`mr-1 ${ARTICLE_CLASS[card.article]}`}>
                    {card.article}
                  </span>
                )}
                {card.word}{" "}
                <span className="text-xs text-stone-500">· {card.translation}</span>
              </span>
              <MasteryPill mastery={mastery} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ReviewContent() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>("grammar");
  const [grammar, setGrammar] = useState<GrammarReview | null>(null);
  const [vocab, setVocab] = useState<VocabReview | null>(null);

  useEffect(() => {
    if (!user) return;
    getGrammarReview(user.id).then(setGrammar);
    getVocabReview(user.id).then(setVocab);
  }, [user]);

  const grammarLearned = useMemo(() => {
    if (!grammar) return 0;
    return grammar.totalLessons - grammar.masteryCounts.sin_empezar;
  }, [grammar]);

  const vocabLearned = useMemo(() => {
    if (!vocab) return 0;
    return vocab.totalCards - vocab.masteryCounts.sin_empezar;
  }, [vocab]);

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        eyebrow="Tu progreso"
        title="Revisión"
        subtitle="Tu dominio real del alemán: lo que ya controlas y lo que necesita repaso."
      />

      <div role="tablist" className="flex gap-6 border-b border-stone-800">
        {(["grammar", "vocab"] as const).map((t) => (
          <button
            key={t}
            role="tab"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
            className={`-mb-px border-b-2 pb-3 font-semibold transition ${
              tab === t
                ? "border-amber-500 text-stone-100"
                : "border-transparent text-stone-500 hover:text-stone-300"
            }`}
          >
            {t === "grammar" ? "Gramática" : "Vocabulario"}
          </button>
        ))}
      </div>

      {tab === "grammar" && (
        <div className="space-y-6">
          {!grammar ? (
            <p className="text-sm text-stone-500">Cargando estadísticas...</p>
          ) : grammar.totalLessons === 0 ? (
            <p className="text-sm text-stone-500">
              No hay lecciones cargadas todavía. Ejecuta{" "}
              <code className="rounded bg-stone-800 px-1">npm run db:seed</code>.
            </p>
          ) : (
            <>
              <StatsHeader
                title="Temas"
                learned={grammarLearned}
                toLearn={grammar.masteryCounts.sin_empezar}
                masteryCounts={grammar.masteryCounts}
                practiceHref="/lessons"
              />
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  Todas las categorías · {grammar.categories.length}
                </p>
                <div className="grid items-start gap-3 lg:grid-cols-2">
                  {grammar.categories.map((c) => (
                    <GrammarCategoryRow key={c.topic} category={c} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {tab === "vocab" && (
        <div className="space-y-6">
          {!vocab ? (
            <p className="text-sm text-stone-500">Cargando estadísticas...</p>
          ) : vocab.totalCards === 0 ? (
            <p className="text-sm text-stone-500">
              No hay tarjetas cargadas todavía. Ejecuta{" "}
              <code className="rounded bg-stone-800 px-1">npm run db:seed</code>.
            </p>
          ) : (
            <>
              <StatsHeader
                title="Palabras"
                learned={vocabLearned}
                toLearn={vocab.masteryCounts.sin_empezar}
                masteryCounts={vocab.masteryCounts}
                practiceHref="/flashcards"
              />
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
                  Todas las categorías · {vocab.categories.length}
                </p>
                <div className="grid items-start gap-3 lg:grid-cols-2">
                  {vocab.categories.map((c) => (
                    <VocabCategoryRow key={c.deck.id} category={c} />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default function ReviewPage() {
  return (
    <RequireAuth>
      <ReviewContent />
    </RequireAuth>
  );
}
