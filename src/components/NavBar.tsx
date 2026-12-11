"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import { useT } from "@/components/LanguageProvider";
import type { MessageKey } from "@/lib/i18n/messages";
import {
  IconCards,
  IconChart,
  IconChat,
  IconCompass,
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

      <nav
        className={`fixed inset-x-0 bottom-0 z-40 justify-between border-t border-stone-800 bg-stone-950/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden ${focus ? "hidden" : "flex"}`}
      >
        {links.map(({ href, label, short, Icon }) => (
          <Link
            key={href}
            href={href}
            className={`relative flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium transition active:scale-95 ${
              pathname.startsWith(href)
                ? "text-amber-300"
                : "text-stone-400"
            }`}
          >
            {pathname.startsWith(href) && (
              <span className="absolute top-0 h-0.5 w-8 rounded-full bg-amber-400" />
            )}
            <Icon size={22} />
            {t(short ?? label)}
          </Link>
        ))}
      </nav>
    </>
  );
}
