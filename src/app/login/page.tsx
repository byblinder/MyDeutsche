"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import SetupNotice from "@/components/SetupNotice";
import { IconCards, IconChat, IconMic } from "@/components/icons";

const FEATURES = [
  { Icon: IconChat, title: "Conversaciones reales", text: "Chatea con la IA en situaciones de la vida diaria." },
  { Icon: IconMic, title: "Pronunciación con feedback", text: "Grábate y ve qué palabras mejorar." },
  { Icon: IconCards, title: "Tarjetas que se adaptan", text: "Repaso espaciado con tu propio vocabulario." },
];

function GoogleLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z" />
      <path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.9-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

export default function LoginPage() {
  const { configured, signInWithPassword, signUpWithPassword, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!configured) {
    return (
      <div className="mx-auto max-w-md pt-10">
        <SetupNotice />
      </div>
    );
  }

  async function handleGoogle() {
    setError(null);
    setBusy(true);
    const { error } = await signInWithGoogle();
    if (error) {
      setError(error);
      setBusy(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await signInWithPassword(email, password);
        if (error) {
          setError(error);
        } else {
          router.replace("/learn");
        }
      } else {
        const { error } = await signUpWithPassword(email, password);
        if (error) {
          setError(error);
        } else {
          setInfo(
            "Cuenta creada. Si tu proyecto de Supabase requiere confirmación por email, revisa tu bandeja de entrada."
          );
        }
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid overflow-y-auto bg-stone-950 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      {/* Brand panel */}
      <aside className="relative hidden flex-col justify-between overflow-hidden border-r border-stone-800 bg-gradient-to-br from-amber-950/50 via-stone-950 to-stone-950 p-12 lg:flex">
        <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-amber-600/10 blur-3xl" />
        <p className="font-display relative text-2xl font-bold tracking-tight">
          My<span className="text-amber-400">Deutsche</span>
        </p>
        <div className="relative space-y-10">
          <h1 className="font-display max-w-md text-5xl leading-[1.05] font-bold tracking-tight">
            Tu alemán real, <span className="text-amber-400">todos los días.</span>
          </h1>
          <ul className="space-y-5">
            {FEATURES.map(({ Icon, title, text }) => (
              <li key={title} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400">
                  <Icon size={22} />
                </span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="block text-sm text-stone-400">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="relative font-mono text-[11px] tracking-[0.2em] text-stone-600 uppercase">
          A1 · A2 · B1 · B2
        </p>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-2 lg:hidden">
            <p className="font-display text-3xl font-bold tracking-tight">
              My<span className="text-amber-400">Deutsche</span>
            </p>
            <p className="text-sm text-stone-400">Tu alemán real, todos los días.</p>
          </div>

          <div className="space-y-1">
            <h2 className="font-display text-3xl font-bold tracking-tight">
              {mode === "signin" ? "Bienvenido de nuevo" : "Crea tu cuenta"}
            </h2>
            <p className="text-sm text-stone-400">
              {mode === "signin"
                ? "Entra para seguir con tu racha."
                : "Empieza a aprender alemán en un minuto."}
            </p>
          </div>

          <button
            type="button"
            onClick={handleGoogle}
            disabled={busy}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-stone-700 bg-stone-900/60 py-3 text-sm font-semibold transition hover:bg-stone-800 disabled:opacity-50"
          >
            <GoogleLogo />
            Continuar con Google
          </button>

          <div className="flex items-center gap-3 text-xs text-stone-600">
            <span className="h-px flex-1 bg-stone-800" />
            o con tu email
            <span className="h-px flex-1 bg-stone-800" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-stone-800 bg-stone-900/60 px-4 py-3 text-sm outline-none transition focus:border-amber-500/70"
                placeholder="tu@email.com"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
                Contraseña
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-stone-800 bg-stone-900/60 px-4 py-3 text-sm outline-none transition focus:border-amber-500/70"
                placeholder="••••••••"
              />
            </div>

            {error && <p className="text-sm text-rose-400">{error}</p>}
            {info && <p className="text-sm text-emerald-400">{info}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold tracking-wide text-stone-950 uppercase transition hover:bg-amber-400 disabled:opacity-50"
            >
              {busy ? "Un momento..." : mode === "signin" ? "Entrar" : "Crear cuenta"}
            </button>
          </form>

          <p className="text-center text-sm text-stone-500">
            {mode === "signin" ? "¿No tienes cuenta?" : "¿Ya tienes cuenta?"}{" "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setError(null);
                setInfo(null);
              }}
              className="font-semibold text-amber-400 hover:text-amber-300"
            >
              {mode === "signin" ? "Créala" : "Entra"}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
