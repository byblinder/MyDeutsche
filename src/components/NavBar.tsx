"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { useT } from "@/components/LanguageProvider";
import { getOrCreateProfile } from "@/lib/data/profile";
import { getSituations } from "@/lib/data/situations";
import { getAllDecksWithCards, getPracticeSentences } from "@/lib/data/flashcards";
import { getPathSteps, getCompletedStepIds } from "@/lib/data/path";
import { getPronunciationPhrases, getRecentPronunciationAttempts } from "@/lib/data/pronunciation";
import type { MessageKey } from "@/lib/i18n/messages";
import {
  IconCards,
  IconChart,
  IconChat,
  IconClose,
  IconCompass,
  IconFlame,
  IconLogout,
  IconMenu,
  IconMic,
} from "@/components/icons";

const links: { href: string; label: MessageKey; short?: MessageKey; Icon: typeof IconMic }[] = [
  { href: "/learn", label: "nav.learn", Icon: IconCompass },
  { href: "/flashcards", label: "nav.cards", Icon: IconCards },
  { href: "/review", label: "nav.review", Icon: IconChart },
  { href: "/situations", label: "nav.situations", Icon: IconChat },
  { href: "/pronunciation", label: "nav.pronunciation", short: "nav.pronunciationShort", Icon: IconMic },
];

export default function NavBar() {
  const pathname = usePathname();
  const { user, configured, signOut } = useAuth();
  const { t } = useT();
  const [menuOpen, setMenuOpen] = useState(false);
  const [streak, setStreak] = useState<number | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const userId = user?.id;

  // Close the drawer on navigation (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    getOrCreateProfile(userId)
      .then((p) => {
        if (!cancelled) setStreak(p.streak_count);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [userId, pathname]);

  // Warm the caches of the heavier sections once idle, so opening them is instant.
  useEffect(() => {
    if (!userId) return;
    const warm = () => {
      const jobs = [
        getSituations(),
        getPracticeSentences(),
        getAllDecksWithCards(),
        getPathSteps(),
        getCompletedStepIds(userId),
        getRecentPronunciationAttempts(userId),
        getPronunciationPhrases(userId),
      ];
      jobs.forEach((j) => j.catch(() => {}));
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(warm);
    else setTimeout(warm, 800);
  }, [userId]);

  // Swipe right from the left edge opens the drawer; swipe left closes it.
  useEffect(() => {
    function onStart(e: TouchEvent) {
      const t0 = e.touches[0];
      touchStart.current = { x: t0.clientX, y: t0.clientY };
    }
    function onEnd(e: TouchEvent) {
      const s0 = touchStart.current;
      touchStart.current = null;
      if (!s0) return;
      const t1 = e.changedTouches[0];
      const dx = t1.clientX - s0.x;
      const dy = Math.abs(t1.clientY - s0.y);
      if (dy > 60) return;
      if (dx > 70 && s0.x < 28) setMenuOpen(true);
      else if (dx < -70) setMenuOpen(false);
    }
    document.addEventListener("touchstart", onStart, { passive: true });
    document.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      document.removeEventListener("touchstart", onStart);
      document.removeEventListener("touchend", onEnd);
    };
  }, []);

  if (pathname === "/login") return null;

  // Modo concentración: en una lección o repaso la barra inferior estorba.
  const focus = pathname.startsWith("/learn/") || pathname === "/practice";

  return (
    <>
      <header className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-stone-800 bg-stone-950 px-4 py-6 sm:flex">
          <Link href="/learn" className="font-display mb-8 px-3 text-2xl font-bold tracking-tight">
            My<span className="text-amber-400">Deutsche</span>
          </Link>
          <nav className="flex flex-1 flex-col gap-1">
            {links.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold tracking-wide uppercase transition-colors ${
                  pathname.startsWith(href)
                    ? "bg-amber-500/15 text-amber-300"
                    : "text-stone-300 hover:bg-stone-800"
                }`}
              >
                <Icon size={20} />
                {t(label)}
              </Link>
            ))}
          </nav>
          {configured && user && (
            <div className="mt-4 space-y-1 border-t border-stone-800 pt-4">
              <Link
                href="/account"
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                  pathname.startsWith("/account")
                    ? "bg-amber-500/15 text-amber-300"
                    : "text-stone-300 hover:bg-stone-800"
                }`}
              >
                <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-sm font-bold text-amber-300 uppercase">
                  {(user.email ?? "?")[0]}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold tracking-wide uppercase">{t("nav.account")}</span>
                  <span className="block truncate text-xs text-stone-500">{user.email}</span>
                </span>
              </Link>
              <button
                onClick={() => signOut()}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold tracking-wide text-stone-400 uppercase transition-colors hover:bg-stone-800 hover:text-stone-200"
              >
                <IconLogout size={18} />
                {t("nav.signOut")}
              </button>
            </div>
          )}
      </header>

      {/* Mobile top bar: menu on the left, streak on the right */}
      {!focus && (
        <div className="sticky top-0 z-30 flex items-center justify-between bg-gradient-to-b from-stone-950 via-stone-950/90 to-transparent px-4 pt-[max(0.75rem,env(safe-area-inset-top))] pb-3 sm:hidden">
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Menu"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-800/90 text-stone-100 transition active:scale-95"
          >
            <IconMenu size={22} />
          </button>
          {configured && user && (
            <Link
              href="/learn"
              aria-label="Streak"
              className={`flex h-11 items-center gap-2 rounded-full px-4 font-display text-lg font-bold transition active:scale-95 ${
                (streak ?? 0) > 0 ? "bg-amber-500/15 text-amber-400" : "bg-stone-800/90 text-stone-500"
              }`}
            >
              <IconFlame size={20} />
              {streak ?? 0}
            </Link>
          )}
        </div>
      )}

      {/* Slide-in drawer */}
      <div
        className={`fixed inset-0 z-50 sm:hidden ${menuOpen ? "" : "pointer-events-none"}`}
        aria-hidden={!menuOpen}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute inset-y-0 left-0 flex w-72 max-w-[85%] flex-col border-r border-stone-800 bg-stone-950 px-4 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] transition-transform duration-300 ease-out ${
            menuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="mb-6 flex items-center justify-between px-2">
            <span className="font-display text-2xl font-bold tracking-tight">
              My<span className="text-amber-400">Deutsche</span>
            </span>
            <button
              onClick={() => setMenuOpen(false)}
              aria-label="Close"
              className="flex h-9 w-9 items-center justify-center rounded-full text-stone-400 hover:bg-stone-800"
            >
              <IconClose size={18} />
            </button>
          </div>
          <nav className="flex flex-1 flex-col gap-1">
            {links.map(({ href, label, Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold tracking-wide uppercase ${
                  pathname.startsWith(href) ? "bg-amber-500/15 text-amber-300" : "text-stone-300 active:bg-stone-800"
                }`}
              >
                <Icon size={20} />
                {t(label)}
              </Link>
            ))}
          </nav>
          {configured && user && (
            <div className="space-y-1 border-t border-stone-800 pt-4">
              <Link
                href="/account"
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                  pathname.startsWith("/account") ? "bg-amber-500/15 text-amber-300" : "text-stone-300 active:bg-stone-800"
                }`}
              >
                <span className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-sm font-bold text-amber-300 uppercase">
                  {(user.email ?? "?")[0]}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold tracking-wide uppercase">{t("nav.account")}</span>
                  <span className="block truncate text-xs text-stone-500">{user.email}</span>
                </span>
              </Link>
              <button
                onClick={() => signOut()}
                className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold tracking-wide text-stone-400 uppercase active:bg-stone-800"
              >
                <IconLogout size={18} />
                {t("nav.signOut")}
              </button>
            </div>
          )}
        </aside>
      </div>

      {/* Mobile floating island: icons only, the page title already names the section */}
      <nav
        className={`fixed inset-x-0 bottom-0 z-40 justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden ${focus ? "hidden" : "flex"}`}
      >
        <div className="flex items-center gap-1 rounded-full border border-stone-800 bg-stone-900/95 p-1.5 shadow-2xl shadow-black/60 backdrop-blur">
          {links.map(({ href, label, Icon }) => {
            const active = pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-label={t(label)}
                aria-current={active ? "page" : undefined}
                className={`flex h-11 w-12 items-center justify-center rounded-full transition-colors duration-200 active:scale-90 ${
                  active ? "bg-stone-700/80 text-amber-300" : "text-stone-400"
                }`}
              >
                {/* key restarts the pop animation each time this item becomes active */}
                <span key={active ? "on" : "off"} className={active ? "island-pop" : ""}>
                  <Icon size={22} />
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
