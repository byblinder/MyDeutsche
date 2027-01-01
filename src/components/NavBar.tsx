"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { useT } from "@/components/LanguageProvider";
import { getOrCreateProfile } from "@/lib/data/profile";
import { getSituations } from "@/lib/data/situations";
import { countDue, getAllDecksWithCards, getPracticeSentences } from "@/lib/data/flashcards";
import { getPathSteps, getCompletedStepIds } from "@/lib/data/path";
import { getRecentPronunciationAttempts } from "@/lib/data/pronunciation";
import type { MessageKey } from "@/lib/i18n/messages";
import {
  IconCards,
  IconChart,
  IconCoffee,
  IconChat,
  IconCompass,
  IconFlame,
  IconLogout,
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
  const [streak, setStreak] = useState<number | null>(null);
  const [due, setDue] = useState(0);
  const userId = user?.id;
  const placed = user?.user_metadata?.placement_level;
  const level = typeof placed === "string" && /^[AB][12]$/.test(placed) ? placed : null;
  const onPlacement = pathname === "/placement";

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;
    getOrCreateProfile(userId)
      .then((p) => {
        if (!cancelled) setStreak(p.streak_count);
      })
      .catch(() => {});
    countDue(userId)
      .then((n) => {
        if (!cancelled) setDue(n);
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
      ];
      jobs.forEach((j) => j.catch(() => {}));
    };
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(warm);
    else setTimeout(warm, 800);
  }, [userId]);

  if (pathname === "/login") return null;

  // Modo concentración: en una lección o repaso la barra inferior estorba.
  const focus =
    pathname.startsWith("/learn/") || pathname === "/practice";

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
            {configured && user && (
              <Link
                href="/placement"
                className={`mt-2 flex items-center gap-3 rounded-xl border-t border-stone-800 px-3 py-3 transition-colors ${
                  onPlacement ? "bg-violet-500/15 text-violet-200" : "text-stone-300 hover:bg-stone-800"
                }`}
              >
                <span className="font-display flex h-6 w-8 shrink-0 items-center justify-center rounded-md bg-violet-500/20 text-xs font-bold text-violet-300">
                  {level ?? "?"}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold tracking-wide uppercase">{t("nav.level")}</span>
                  <span className="block truncate text-xs text-stone-500">{t("nav.levelTest")}</span>
                </span>
              </Link>
            )}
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
          {configured && user ? (
            <Link
              href="/account"
              aria-label={t("nav.account")}
              className={`font-display flex h-11 w-11 items-center justify-center rounded-full text-lg font-bold uppercase transition active:scale-95 ${
                pathname.startsWith("/account")
                  ? "bg-amber-500 text-stone-950"
                  : "bg-amber-500/15 text-amber-300"
              }`}
            >
              {(user.email ?? "?")[0]}
            </Link>
          ) : (
            <span />
          )}
          {configured && user && (
            <div className="flex items-center gap-2">
              <Link
                href="/placement"
                aria-label={t("nav.levelTest")}
                className="font-display flex h-11 items-center justify-center rounded-full bg-violet-500/15 px-4 text-lg font-bold text-violet-300 transition active:scale-95"
              >
                {level ?? <span className="text-sm">{t("nav.level")}</span>}
              </Link>
              <Link
                href="/practice"
                aria-label="Review"
                className={`relative flex h-11 w-11 items-center justify-center rounded-full transition active:scale-95 ${
                  due > 0 ? "bg-sky-500/15 text-sky-300" : "bg-stone-800/90 text-stone-500"
                }`}
              >
                <IconCoffee size={21} />
                {due > 0 && (
                  <span className="absolute top-0.5 right-0.5 h-3 w-3 rounded-full border-2 border-stone-950 bg-sky-400" />
                )}
              </Link>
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
            </div>
          )}
        </div>
      )}

      {/* Mobile floating island: icons only, the page title already names the section */}
      <nav
        data-bottom-nav={focus ? undefined : ""}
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
