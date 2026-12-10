"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import {
  IconCards,
  IconChart,
  IconChat,
  IconCompass,
  IconMic,
} from "@/components/icons";

const links = [
  { href: "/learn", label: "Aprender", Icon: IconCompass },
  { href: "/flashcards", label: "Tarjetas", Icon: IconCards },
  { href: "/review", label: "Revisión", Icon: IconChart },
  { href: "/situations", label: "Situaciones", Icon: IconChat },
  { href: "/pronunciation", label: "Voz", Icon: IconMic },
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
            {configured && user && (
              <button
                onClick={() => signOut()}
                className="mt-auto rounded-xl px-3 py-3 text-left text-sm font-semibold tracking-wide text-stone-400 uppercase hover:bg-stone-800 hover:text-stone-200"
              >
                Salir
              </button>
            )}
          </nav>
      </header>

      <nav
        className={`fixed inset-x-0 bottom-0 z-40 justify-between border-t border-stone-800 bg-stone-950/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden ${focus ? "hidden" : "flex"}`}
      >
        {links.map(({ href, label, Icon }) => (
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
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
