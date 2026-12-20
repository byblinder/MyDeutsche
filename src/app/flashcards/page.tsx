"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { authFetch } from "@/lib/authFetch";
import { useAuth } from "@/components/AuthProvider";
import RequireAuth from "@/components/RequireAuth";
import {
  getDeckStats,
  getDeckQueue,
  seedCardsForReview,
  type CardWithState,
  type DeckStats,
} from "@/lib/data/flashcards";
import SpeakButton from "@/components/SpeakButton";
import SectionHeader from "@/components/SectionHeader";
import TopicIcon from "@/components/TopicIcon";
import type { Deck } from "@/lib/types/database";
import {
  IconArrowRight,
  IconChevronLeft,
  IconChevronRight,
  IconDotsVertical,
  IconEdit,
  IconSparkles,
  IconTrash,
} from "@/components/icons";

const articleClass: Record<string, string> = {
  der: "article-der",
  die: "article-die",
  das: "article-das",
};

const ALL_KEY = "all"; // legado en localStorage

function pickDeckId(stats: DeckStats[], preferred: string | null): string | null {
  if (preferred && stats.some((s) => s.deck.id === preferred)) return preferred;
  return stats[0]?.deck.id ?? null;
}

const TOPIC_ORDER = [
  "Gramática",
  "Números y tiempo",
  "Casa y familia",
  "Comida y compras",
  "Salud",
  "Ciudad y viajes",
  "Trabajo y trámites",
  "Ocio y cultura",
  "Sociedad y actualidad",
  "Generadas por IA",
];
const OTHER_TOPIC = "Otros";

function groupDecksByTopic(decks: DeckStats[]): { topic: string; decks: DeckStats[] }[] {
  const byTopic = new Map<string, DeckStats[]>();
  for (const stat of decks) {
    const topic = stat.deck.topic ?? OTHER_TOPIC;
    const list = byTopic.get(topic) ?? [];
    list.push(stat);
    byTopic.set(topic, list);
  }

  const order = [...TOPIC_ORDER, OTHER_TOPIC];
  return order
    .filter((topic) => byTopic.has(topic))
    .map((topic) => ({ topic, decks: byTopic.get(topic)! }));
}

function lastCardKey(userId: string, categoryKey: string) {
  return `flashcards:lastCardId:${userId}:${categoryKey}`;
}

function lastCategoryKey(userId: string) {
  return `flashcards:lastCategory:${userId}`;
}

function DotsIcon() {
  return <IconDotsVertical />;
}

function MenuItem({
  icon,
  label,
  onClick,
  disabled,
  danger,
}: {
  icon: ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition disabled:opacity-50 ${
        danger
          ? "text-rose-400 hover:bg-rose-950/40"
          : "text-stone-300 hover:bg-stone-800"
      }`}
    >
      <span className={danger ? "text-rose-400/80" : "text-stone-500"}>{icon}</span>
      {label}
    </button>
  );
}

function DeckMenu({
  deck,
  active,
  onUpdated,
  onDeleted,
}: {
  deck: Deck;
  active?: boolean;
  onUpdated: () => void;
  onDeleted: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(deck.title);
  const [busy, setBusy] = useState<"expand" | "delete" | "edit" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleExpand() {
    setBusy("expand");
    setError(null);
    try {
      const res = await authFetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "flashcards-expand", deckId: deck.id }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "No se pudieron añadir tarjetas.");
      setOpen(false);
      onUpdated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido.");
    } finally {
      setBusy(null);
    }
  }

  async function handleSaveTitle() {
    const trimmed = title.trim();
    if (!trimmed) return;
    setBusy("edit");
    setError(null);
    try {
      const res = await authFetch(`/api/decks/${deck.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: trimmed }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "No se pudo guardar el título.");
      setEditing(false);
      setOpen(false);
      onUpdated();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido.");
    } finally {
      setBusy(null);
    }
  }

  async function handleDelete() {
    if (!confirm(`¿Eliminar el mazo "${deck.title}" y todas sus tarjetas?`)) return;
    setBusy("delete");
    setError(null);
    try {
      const res = await authFetch(`/api/decks/${deck.id}`, { method: "DELETE" });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "No se pudo eliminar el mazo.");
      setOpen(false);
      onDeleted();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="absolute right-1.5 top-1/2 z-10 -translate-y-1/2">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
          setError(null);
        }}
        aria-label="Opciones del mazo"
        aria-expanded={open}
        className={`flex h-7 w-7 items-center justify-center rounded-md text-stone-500 transition hover:bg-stone-800/80 hover:text-stone-300 ${
          open || active ? "opacity-100" : "opacity-0 group-hover/row:opacity-100"
        }`}
      >
        <DotsIcon />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Cerrar menú"
            className="fixed inset-0 z-40"
            onClick={() => {
              setOpen(false);
              setEditing(false);
            }}
          />
          <div className="absolute right-0 top-full z-50 mt-0.5 w-44 rounded-xl border border-stone-700 bg-stone-900 py-1 shadow-xl">
            {editing ? (
              <div className="space-y-2 px-3 py-2">
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-lg border border-stone-700 bg-stone-950 px-2 py-1.5 text-sm outline-none focus:border-amber-500"
                  autoFocus
                />
                <div className="flex gap-1.5">
                  <button
                    onClick={handleSaveTitle}
                    disabled={busy === "edit" || !title.trim()}
                    className="flex-1 rounded-lg bg-amber-500 px-2 py-1 text-xs font-semibold text-stone-950 disabled:opacity-50"
                  >
                    {busy === "edit" ? "Guardando..." : "Guardar"}
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    className="rounded-lg border border-stone-700 px-2 py-1 text-xs text-stone-400"
                  >
                    Cancelar
                  </button>
                </div>
              </div>
            ) : (
              <>
                <MenuItem
                  icon={<IconEdit size={15} />}
                  label="Editar título"
                  onClick={() => {
                    setTitle(deck.title);
                    setEditing(true);
                  }}
                />
                <MenuItem
                  icon={<IconSparkles size={15} />}
                  label={busy === "expand" ? "Generando..." : "Ampliar con IA"}
                  onClick={handleExpand}
                  disabled={busy === "expand"}
                />
                <MenuItem
                  icon={<IconTrash size={15} />}
                  label={busy === "delete" ? "Eliminando..." : "Eliminar mazo"}
                  onClick={handleDelete}
                  disabled={busy === "delete"}
                  danger
                />
              </>
            )}
            {error && <p className="px-3 py-1 text-xs text-rose-400">{error}</p>}
          </div>
        </>
      )}
    </div>
  );
}

function DeckHeader({
  deck,
  cardIndex,
  cardTotal,
  onUpdated,
  onDeleted,
}: {
  deck: Deck | undefined;
  cardIndex?: number;
  cardTotal?: number;
  onUpdated: () => void;
  onDeleted: (deckId: string) => void;
}) {
  if (!deck) {
    if (cardIndex == null || cardTotal == null) return null;
    return (
      <p className="mb-4 text-center text-xs text-stone-500">
        Tarjeta {cardIndex} / {cardTotal}
      </p>
    );
  }

  return (
    <div className="group/row relative mb-4 rounded-xl border border-stone-800 bg-stone-900/40 px-3 py-2.5">
      <div className="min-w-0 pr-8">
        <p className="truncate text-sm font-medium text-stone-200">{deck.title}</p>
        {cardIndex != null && cardTotal != null && (
          <p className="text-xs text-stone-500">
            Tarjeta {cardIndex} / {cardTotal}
          </p>
        )}
      </div>
      <DeckMenu
        key={`${deck.id}-${deck.title}`}
        deck={deck}
        active
        onUpdated={onUpdated}
        onDeleted={() => onDeleted(deck.id)}
      />
    </div>
  );
}

function FlashcardsShell({
  sidebar,
  children,
}: {
  sidebar: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="animate-fade-in space-y-6">
      <SectionHeader section="cards" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0">{children}</div>
        {sidebar}
      </div>
    </div>
  );
}

function CategorySidebar({
  decks,
  selectedDeckId,
  onSelect,
  onDeckUpdated,
  onDeckDeleted,
  generating,
  topic,
  setTopic,
  onGenerate,
  genError,
}: {
  decks: DeckStats[] | null;
  selectedDeckId: string | null;
  onSelect: (id: string) => void;
  onDeckUpdated: () => void;
  onDeckDeleted: (deckId: string) => void;
  generating: boolean;
  topic: string;
  setTopic: (v: string) => void;
  onGenerate: () => void;
  genError: string | null;
}) {
  const groups = decks ? groupDecksByTopic(decks) : [];

  return (
    <aside className="space-y-4 lg:sticky lg:top-8 lg:self-start">
      <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
        <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
          Categorías
        </p>
        <div className="space-y-1">
          {groups.map(({ topic, decks: topicDecks }) => {
            const hasSelected = topicDecks.some(({ deck }) => deck.id === selectedDeckId);
            const learnedSum = topicDecks.reduce((n, d) => n + d.learned, 0);
            const totalSum = topicDecks.reduce((n, d) => n + d.total, 0);
            return (
              <details key={topic} className="group" open={hasSelected || undefined}>
                <summary
                  className={`flex cursor-pointer list-none items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-stone-800/60 ${
                    hasSelected ? "bg-stone-800/40" : ""
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                      hasSelected
                        ? "bg-amber-500/15 text-amber-400"
                        : "bg-stone-800 text-stone-400"
                    }`}
                  >
                    <TopicIcon topic={topic} size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-stone-200">
                      {topic}
                    </span>
                    <span className="mt-1 block h-1 overflow-hidden rounded-full bg-stone-800">
                      <span
                        className="block h-full rounded-full bg-amber-500"
                        style={{
                          width: `${totalSum ? (learnedSum / totalSum) * 100 : 0}%`,
                        }}
                      />
                    </span>
                  </span>
                  <span className="font-mono text-[11px] text-stone-500">
                    {learnedSum}/{totalSum}
                  </span>
                  <span className="text-stone-600 transition group-open:rotate-90">›</span>
                </summary>
                <div className="mt-1 mb-2 ml-5 space-y-0.5 border-l border-stone-800 pl-3">
                  {topicDecks.map(({ deck, total, learned }) => (
                    <div
                      key={deck.id}
                      className={`group/row relative rounded-lg transition ${
                        selectedDeckId === deck.id
                          ? "bg-amber-500/10"
                          : "hover:bg-stone-800/60"
                      }`}
                    >
                      <button
                        onClick={() => onSelect(deck.id)}
                        className={`flex w-full items-center justify-between gap-2 px-3 py-2 pr-9 text-left text-sm ${
                          selectedDeckId === deck.id
                            ? "font-semibold text-amber-300"
                            : "text-stone-300"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-1.5 truncate">
                          <span className="truncate">{deck.title}</span>
                          {deck.source === "ai" && (
                            <span className="shrink-0 rounded-full border border-violet-800/60 bg-violet-950/30 px-1.5 py-0.5 text-[9px] text-violet-300">
                              IA
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-stone-500">
                          {learned}/{total}
                        </span>
                      </button>
                      <DeckMenu
                        key={`${deck.id}-${deck.title}`}
                        deck={deck}
                        active={selectedDeckId === deck.id}
                        onUpdated={onDeckUpdated}
                        onDeleted={() => onDeckDeleted(deck.id)}
                      />
                    </div>
                  ))}
                </div>
              </details>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-950/50 to-violet-950/10 p-4">
        <p className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-violet-300/80 uppercase">
          <IconSparkles size={13} />
          Con IA
        </p>
        <p className="mb-3 text-sm text-stone-300">
          ¿Necesitas vocabulario de algo concreto? Pide tarjetas nuevas.
        </p>
        <input
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="Ej. ropa, el trabajo, el médico..."
          className="mb-2 w-full rounded-xl border border-stone-700 bg-stone-950 px-3 py-2 text-sm outline-none focus:border-violet-400"
        />
        <button
          onClick={onGenerate}
          disabled={generating || !topic.trim()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-2.5 text-sm font-bold tracking-wide uppercase hover:bg-violet-500 disabled:opacity-50"
        >
          {generating ? "Generando..." : "Generar tarjetas"}
        </button>
        {genError && <p className="mt-2 text-xs text-rose-400">{genError}</p>}
      </div>
    </aside>
  );
}

function FlashcardsContent() {
  const { user } = useAuth();
  const [decks, setDecks] = useState<DeckStats[] | null>(null);
  const [selectedDeckId, setSelectedDeckId] = useState<string | null>(null);
  const [queue, setQueue] = useState<CardWithState[] | null>(null);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [flinging, setFlinging] = useState(false);
  const swipe = useRef<{ x: number; y: number; active: boolean; moved: boolean } | null>(null);
  const [sessionDone, setSessionDone] = useState(0);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [topic, setTopic] = useState("");

  const categoryKey = selectedDeckId ?? "";

  const loadDecks = useCallback(async (opts?: { preferStored?: boolean }) => {
    if (!user) return;
    const stats = await getDeckStats(user.id);
    setDecks(stats);
    setSelectedDeckId((current) => {
      let preferred = current;
      if (opts?.preferStored) {
        const stored = localStorage.getItem(lastCategoryKey(user.id));
        preferred = stored && stored !== ALL_KEY ? stored : current;
      }
      const nextId = pickDeckId(stats, preferred);
      if (nextId) localStorage.setItem(lastCategoryKey(user.id), nextId);
      return nextId;
    });
  }, [user]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- carga inicial de mazos
    void loadDecks({ preferStored: true });
  }, [loadDecks]);

  const loadQueue = useCallback(() => {
    if (!user || !selectedDeckId) {
      setQueue([]);
      return;
    }
    getDeckQueue(user.id, selectedDeckId).then((q) => {
      setQueue(q);
      setFlipped(false);
      setSessionDone(0);
      const lastCardId = localStorage.getItem(lastCardKey(user.id, categoryKey));
      const resumeIndex = lastCardId
        ? q.findIndex((c) => c.id === lastCardId)
        : -1;
      setIndex(resumeIndex >= 0 ? resumeIndex : 0);
    });
  }, [user, selectedDeckId, categoryKey]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- recargar cola al cambiar mazo
    loadQueue();
  }, [loadQueue]);

  useEffect(() => {
    if (!user || !queue || !selectedDeckId || index >= queue.length) return;
    localStorage.setItem(lastCardKey(user.id, categoryKey), queue[index].id);
  }, [user, queue, index, categoryKey, selectedDeckId]);

  function selectCategory(deckId: string) {
    if (!user) return;
    setSelectedDeckId(deckId);
    localStorage.setItem(lastCategoryKey(user.id), deckId);
  }

  async function handleDeckDeleted(deckId: string) {
    if (!user) return;
    const stats = await getDeckStats(user.id);
    setDecks(stats);
    if (selectedDeckId === deckId) {
      const nextId = pickDeckId(
        stats.filter((s) => s.deck.id !== deckId),
        null
      );
      setSelectedDeckId(nextId);
      if (nextId) localStorage.setItem(lastCategoryKey(user.id), nextId);
      else localStorage.removeItem(lastCategoryKey(user.id));
    }
  }

  function handleDeckUpdated() {
    loadDecks();
    loadQueue();
  }

  const selectedDeck = decks?.find((d) => d.deck.id === selectedDeckId)?.deck;

  async function handleGenerate() {
    if (!user || !topic.trim()) return;
    setGenerating(true);
    setGenError(null);
    try {
      const res = await authFetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "flashcards", topic }),
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(body.error ?? "No se pudieron generar las tarjetas.");
      setTopic("");
      loadDecks();
      selectCategory(body.deck.id);
    } catch (err) {
      setGenError(err instanceof Error ? err.message : "Error desconocido.");
    } finally {
      setGenerating(false);
    }
  }

  const sidebarProps = {
    decks,
    selectedDeckId,
    onSelect: selectCategory,
    onDeckUpdated: handleDeckUpdated,
    onDeckDeleted: handleDeckDeleted,
    generating,
    topic,
    setTopic,
    onGenerate: handleGenerate,
    genError,
  };

  if (!decks || !selectedDeckId) {
    return (
      <FlashcardsShell sidebar={<CategorySidebar {...sidebarProps} />}>
        <p className="text-stone-400">
          {!decks ? "Cargando mazos..." : "No hay mazos. Genera uno con IA."}
        </p>
      </FlashcardsShell>
    );
  }

  if (!queue) {
    return (
      <FlashcardsShell sidebar={<CategorySidebar {...sidebarProps} />}>
        <p className="text-stone-400">Cargando tarjetas...</p>
      </FlashcardsShell>
    );
  }

  if (queue.length === 0) {
    return (
      <FlashcardsShell sidebar={<CategorySidebar {...sidebarProps} />}>
        <div>
          <DeckHeader
            deck={selectedDeck}
            onUpdated={handleDeckUpdated}
            onDeleted={handleDeckDeleted}
          />
          <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-8 text-center">
          <h2 className="text-lg font-semibold">Este mazo está vacío.</h2>
          <p className="text-sm text-stone-400">
            Vuelve más tarde o pide tarjetas nuevas de un tema que te interese.
          </p>
          </div>
        </div>
      </FlashcardsShell>
    );
  }

  if (index >= queue.length) {
    return (
      <FlashcardsShell sidebar={<CategorySidebar {...sidebarProps} />}>
        <div className="rounded-2xl border border-stone-800 bg-stone-900/50 p-8 text-center sm:order-2">
          <p className="mb-1 text-4xl">✅</p>
          <h2 className="text-lg font-semibold">
            Sesión terminada: {sessionDone} tarjetas repasadas
          </h2>
          <button
            onClick={loadQueue}
            className="mt-4 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-400"
          >
            Repasar más
          </button>
        </div>
      </FlashcardsShell>
    );
  }

  const card = queue[index];
  const total = queue.length;

  // Aquí solo se mira y se escucha; la nota la pone el repaso del día
  // (que te pregunta y se autocorrige). Ver la tarjeta la mete en el repaso.
  async function handleContinue() {
    if (!user) return;
    seedCardsForReview(user.id, [card.id]).catch(() => {});
    setSessionDone((n) => n + 1);
    setFlipped(false);
    setIndex((i) => i + 1);
    loadDecks();
  }

  function handlePrev() {
    setFlipped(false);
    setIndex((i) => Math.max(0, i - 1));
  }

  function handleNext() {
    setFlipped(false);
    setIndex((i) => Math.min(total, i + 1));
  }

  const SWIPE_THRESHOLD = 70;

  function onSwipeDown(e: React.PointerEvent) {
    swipe.current = { x: e.clientX, y: e.clientY, active: false, moved: false };
  }

  function onSwipeMove(e: React.PointerEvent) {
    const s = swipe.current;
    if (!s) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (!s.active) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
      s.active = true;
      s.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDragX(dx);
  }

  function onSwipeEnd() {
    const s = swipe.current;
    const dx = dragX;
    if (!s?.active) {
      swipe.current = null;
      setDragX(0);
      return;
    }
    // keep "moved" until the trailing click event has been ignored
    swipe.current = { ...s, active: false };
    setTimeout(() => (swipe.current = null), 0);
    const goNext = dx <= -SWIPE_THRESHOLD;
    const goPrev = dx >= SWIPE_THRESHOLD && index > 0;
    if (!goNext && !goPrev) {
      setDragX(0);
      return;
    }
    // fling the card off-screen, then change card
    setFlinging(true);
    setDragX(goNext ? -520 : 520);
    setTimeout(() => {
      setFlinging(false);
      setDragX(0);
      if (goNext) {
        if (flipped) handleContinue();
        else handleNext();
      } else handlePrev();
    }, 160);
  }

  return (
    <FlashcardsShell sidebar={<CategorySidebar {...sidebarProps} />}>
      <div>
        <DeckHeader
          deck={selectedDeck}
          cardIndex={index + 1}
          cardTotal={total}
          onUpdated={handleDeckUpdated}
          onDeleted={handleDeckDeleted}
        />

        <div className="relative">
          {index + 1 < total && (
            <>
              <div className="absolute inset-x-6 top-4 bottom-[-12px] rounded-3xl border border-stone-800/70 bg-stone-900/30" />
              <div className="absolute inset-x-3 top-2 bottom-[-6px] rounded-3xl border border-stone-800 bg-stone-900/50" />
            </>
          )}
          <div
            className="relative touch-pan-y select-none"
            onPointerDown={onSwipeDown}
            onPointerMove={onSwipeMove}
            onPointerUp={onSwipeEnd}
            onPointerCancel={onSwipeEnd}
            style={{
              transform: dragX ? `translateX(${dragX}px) rotate(${dragX / 22}deg)` : undefined,
              opacity: flinging ? 0 : 1 - Math.min(Math.abs(dragX) / 500, 0.3),
              transition: dragX && !flinging ? "none" : "transform 0.16s ease-out, opacity 0.16s",
            }}
          >
          <button
            onClick={() => {
              if (swipe.current?.moved) return;
              setFlipped((f) => !f);
            }}
            className="flex min-h-[320px] w-full flex-col items-center justify-center rounded-3xl border border-stone-800 bg-stone-900/60 px-6 pt-14 pb-10 text-center transition hover:border-amber-500/40 sm:min-h-[360px] sm:px-10"
          >
            {!flipped ? (
              <>
                <p className="font-display text-4xl font-bold break-words sm:text-5xl">
                  {card.article && (
                    <span className={`${articleClass[card.article]} mr-2`}>
                      {card.article}
                    </span>
                  )}
                  {card.word}
                </p>
                {card.gender && (
                  <p className="mt-1 text-xs text-stone-500">{card.gender}</p>
                )}
                <p className="mt-6 text-xs text-stone-600">Toca para ver la traducción</p>
              </>
            ) : (
              <>
                <p className="mb-2 text-sm text-stone-500">
                  {card.article ? `${card.article} ` : ""}
                  {card.word}
                </p>
                <p className="font-display text-3xl font-bold break-words text-amber-300 sm:text-4xl">
                  {card.translation}
                </p>
                {card.example_sentence && (
                  <div className="mt-4 space-y-1 text-sm text-stone-400">
                    <p>{card.example_sentence}</p>
                    <p className="italic">{card.example_translation}</p>
                  </div>
                )}
                {card.tags && card.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-stone-700 px-2 py-0.5 text-[10px] text-stone-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </>
            )}
          </button>

          <div className="absolute top-3 right-3">
            <SpeakButton
              getText={() =>
                flipped
                  ? card.example_sentence || card.word
                  : card.article
                    ? `${card.article} ${card.word}`
                    : card.word
              }
              label=""
              iconSize={20}
              ariaLabel="Escuchar"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-amber-500/15 text-amber-300 transition hover:bg-amber-500/25 active:scale-90 disabled:opacity-60"
            />
          </div>

          <div
            className="pointer-events-none absolute top-6 left-6 rounded-xl border-2 border-amber-400 px-3 py-1 text-sm font-extrabold tracking-wider text-amber-400 uppercase"
            style={{ opacity: Math.min(Math.max(-dragX, 0) / SWIPE_THRESHOLD, 1), transform: "rotate(-8deg)" }}
          >
            {flipped ? "Vista ✓" : "Siguiente →"}
          </div>
          {index > 0 && (
            <div
              className="pointer-events-none absolute top-6 right-20 rounded-xl border-2 border-stone-400 px-3 py-1 text-sm font-extrabold tracking-wider text-stone-300 uppercase"
              style={{ opacity: Math.min(Math.max(dragX, 0) / SWIPE_THRESHOLD, 1), transform: "rotate(8deg)" }}
            >
              ← Anterior
            </div>
          )}
          </div>
        </div>

        <p className="mt-3 flex items-center justify-center gap-2 text-xs text-stone-500">
          <span className="animate-pulse">←</span>
          desliza para pasar
          <span className="animate-pulse">→</span>
        </p>

        <div className="mt-3 flex items-center gap-2 rounded-full border border-stone-800 bg-stone-900/60 p-1.5">
          <button
            onClick={handlePrev}
            disabled={index === 0}
            aria-label="Tarjeta anterior"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-stone-300 transition hover:bg-stone-800 active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <IconChevronLeft />
          </button>

          {flipped ? (
            <button
              onClick={handleContinue}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-amber-500 text-sm font-bold text-stone-950 transition hover:bg-amber-400 active:scale-[0.98]"
            >
              Siguiente tarjeta
              <IconArrowRight size={16} />
            </button>
          ) : (
            <div
              className="mx-3 h-1 flex-1 overflow-hidden rounded-full bg-stone-800"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={total}
              aria-valuenow={index + 1}
            >
              <div
                className="h-full rounded-full bg-amber-500/70 transition-all"
                style={{ width: `${((index + 1) / total) * 100}%` }}
              />
            </div>
          )}

          <button
            onClick={handleNext}
            aria-label="Tarjeta siguiente"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-stone-300 transition hover:bg-stone-800 active:scale-90"
          >
            <IconChevronRight />
          </button>
        </div>
      </div>
    </FlashcardsShell>
  );
}

export default function FlashcardsPage() {
  return (
    <RequireAuth>
      <FlashcardsContent />
    </RequireAuth>
  );
}
