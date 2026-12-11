"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import {
  IconCards,
  IconChart,
  IconChat,
  IconCompass,
  IconLogout,
  IconMic,
} from "@/components/icons";

const links: { href: string; label: string; short?: string; Icon: typeof IconMic }[] = [
  { href: "/learn", label: "Aprender", Icon: IconCompass },
  { href: "/flashcards", label: "Tarjetas", Icon: IconCards },
  { href: "/review", label: "Revisión", Icon: IconChart },
  { href: "/situations", label: "Situaciones", Icon: IconChat },
  { href: "/pronunciation", label: "Pronunciación", short: "Pronunc.", Icon: IconMic },
];

export default function NavBar() {
  const pathname = usePathname();
  const { user, configured, signOut } = useAuth();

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
                {label}
              </Link>
            ))}
          </nav>
          {configured && user && (
            <div className="mt-4 rounded-2xl border border-stone-800 bg-stone-900/50 p-3">
              <div className="flex items-center gap-3">
                <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-500/15 text-sm font-bold text-amber-300 uppercase">
                  {(user.email ?? "?")[0]}
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-stone-500 uppercase">
                    Cuenta
                  </p>
                  <p className="truncate text-sm text-stone-300" title={user.email ?? undefined}>
                    {user.email}
                  </p>
                </div>
              </div>
              <button
                onClick={() => signOut()}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-stone-400 transition hover:bg-stone-800 hover:text-stone-200"
              >
                <IconLogout size={16} />
                Salir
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
            {short ?? label}
          </Link>
        ))}
      </nav>
    </>
  );
}
