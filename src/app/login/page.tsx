"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/components/AuthProvider";
import SetupNotice from "@/components/SetupNotice";
import { useT } from "@/components/LanguageProvider";
import LanguageQuickSwitch from "@/components/LanguageQuickSwitch";
import Turnstile, { TURNSTILE_SITE_KEY } from "@/components/Turnstile";
import type { MessageKey } from "@/lib/i18n/messages";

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
  const { t, locale } = useT();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const [captchaRound, setCaptchaRound] = useState(0);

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

  function describe(code: string) {
    const key = `login.err.${code}` as MessageKey;
    return ["disposable_email", "invalid_email", "weak_password", "captcha"].includes(code)
      ? t(key)
      : code;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    if (TURNSTILE_SITE_KEY && !captcha) {
      setError(t("login.err.captcha"));
      return;
    }
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await signInWithPassword(email, password, captcha ?? undefined);
        if (error) {
          setError(describe(error));
        } else {
          router.replace("/learn");
        }
      } else {
        const { error } = await signUpWithPassword(email, password, locale, captcha ?? undefined);
        if (error) {
          setError(describe(error));
        } else {
          setInfo(t("login.created"));
        }
      }
    } finally {
      setBusy(false);
      // Turnstile tokens are single-use: ask for a fresh one after every attempt.
      setCaptcha(null);
      setCaptchaRound((n) => n + 1);
    }
  }

  return (
    <div className="fixed inset-0 z-50 grid overflow-y-auto bg-stone-950 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
      {/* Brand panel */}
      <aside className="hidden flex-col justify-between border-r border-stone-800 bg-stone-900/40 p-12 xl:p-16 lg:flex">
        <p className="font-display text-2xl font-bold tracking-tight">
          My<span className="text-amber-400">Deutsche</span>
        </p>

        <div className="space-y-12">
          <h1 className="font-display max-w-xl text-6xl leading-[1.02] font-bold tracking-tight xl:text-7xl">
            {t("login.tagline1")}
            <br />
            <span className="text-amber-400">{t("login.tagline2")}</span>
          </h1>

          <div className="grid max-w-2xl gap-8 xl:grid-cols-2">
            <div className="space-y-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
                {t("login.sample.label")}
              </p>
              <div className="max-w-[90%] rounded-2xl rounded-bl-md border border-stone-800 bg-stone-900 px-4 py-3">
                <p className="font-medium">{t("login.sample.ai")}</p>
                <p className="mt-0.5 text-sm text-stone-500">{t("login.sample.aiTr")}</p>
              </div>
              <div className="ml-auto max-w-[90%] rounded-2xl rounded-br-md bg-amber-500 px-4 py-3 text-stone-950">
                <p className="font-medium">{t("login.sample.me")}</p>
                <p className="mt-0.5 text-sm text-stone-950/60">{t("login.sample.meTr")}</p>
              </div>
              <p className="ml-auto max-w-[90%] text-right text-xs text-stone-500">
                {t("login.sample.fix")}
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
                {t("login.sample.pronLabel")}
              </p>
              <div className="rounded-2xl border border-stone-800 bg-stone-900 p-4">
                <p className="text-lg leading-snug font-medium">
                  <span className="text-emerald-400">Die</span>{" "}
                  <span className="text-rose-400 underline decoration-2 underline-offset-4">
                    Brötchen
                  </span>{" "}
                  <span className="text-emerald-400">sind frisch.</span>
                </p>
                <div className="mt-4 flex h-8 items-end gap-0.5" aria-hidden>
                  {[30, 55, 40, 80, 65, 90, 50, 70, 35, 60, 85, 45, 25, 55, 40].map((h, i) => (
                    <span
                      key={i}
                      className={`w-1.5 rounded-full ${i >= 4 && i <= 7 ? "bg-rose-400/70" : "bg-emerald-400/60"}`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                  <span className="font-display ml-auto self-center text-2xl leading-none font-bold">
                    82%
                  </span>
                </div>
                <p className="mt-3 border-t border-stone-800 pt-3 text-xs text-stone-400">
                  {t("login.sample.pronTip")}
                </p>
              </div>
            </div>
          </div>
        </div>

        <span />
      </aside>

      {/* Form panel */}
      <main className="relative flex items-center justify-center px-6 py-12">
        <div className="absolute top-5 right-5 sm:top-6 sm:right-8">
          <LanguageQuickSwitch />
        </div>
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-2 lg:hidden">
            <p className="font-display text-3xl font-bold tracking-tight">
              My<span className="text-amber-400">Deutsche</span>
            </p>
            <p className="text-sm text-stone-400">{t("login.tagline1")} {t("login.tagline2")}</p>
          </div>

          <div className="space-y-1">
            <h2 className="font-display text-3xl font-bold tracking-tight">
              {mode === "signin" ? t("login.signin.title") : t("login.signup.title")}
            </h2>
            <p className="text-sm text-stone-400">
              {mode === "signin" ? t("login.signin.sub") : t("login.signup.sub")}
            </p>
          </div>

          <button
            type="button"
            onClick={handleGoogle}
            disabled={busy}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-stone-700 bg-stone-900/60 py-3 text-sm font-semibold transition hover:bg-stone-800 disabled:opacity-50"
          >
            <GoogleLogo />
            {t("login.google")}
          </button>

          <div className="flex items-center gap-3 text-xs text-stone-600">
            <span className="h-px flex-1 bg-stone-800" />
            {t("login.orEmail")}
            <span className="h-px flex-1 bg-stone-800" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] tracking-[0.2em] text-stone-500 uppercase">
                {t("login.email")}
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
                {t("login.password")}
              </label>
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-stone-800 bg-stone-900/60 px-4 py-3 text-sm outline-none transition focus:border-amber-500/70"
                placeholder="••••••••"
              />
            </div>

            <Turnstile key={captchaRound} onToken={setCaptcha} />

            {error && <p className="text-sm text-rose-400">{error}</p>}
            {info && <p className="text-sm text-emerald-400">{info}</p>}

            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-amber-500 py-3 text-sm font-bold tracking-wide text-stone-950 uppercase transition hover:bg-amber-400 disabled:opacity-50"
            >
              {busy ? t("login.wait") : mode === "signin" ? t("login.enter") : t("login.create")}
            </button>
          </form>

          <p className="text-center text-sm text-stone-500">
            {mode === "signin" ? t("login.noAccount") : t("login.haveAccount")}{" "}
            <button
              type="button"
              onClick={() => {
                setMode(mode === "signin" ? "signup" : "signin");
                setError(null);
                setInfo(null);
              }}
              className="font-semibold text-amber-400 hover:text-amber-300"
            >
              {mode === "signin" ? t("login.toSignup") : t("login.toSignin")}
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}
