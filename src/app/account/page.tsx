"use client";

import { useEffect, useRef, useState } from "react";
import type { UserIdentity } from "@supabase/supabase-js";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import PageHeader from "@/components/PageHeader";
import Flag from "@/components/Flag";
import { IconCheck, IconLogout } from "@/components/icons";
import { useT } from "@/components/LanguageProvider";
import { LOCALES, type Locale } from "@/lib/i18n/messages";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const INPUT =
  "w-full rounded-xl border border-stone-800 bg-stone-950 px-3 py-2.5 text-sm outline-none transition focus:border-amber-500/60";
const BTN =
  "rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-stone-950 transition hover:bg-amber-400 disabled:opacity-50";
const BTN_GHOST =
  "rounded-xl border border-stone-700 px-4 py-2.5 text-sm font-semibold text-stone-200 transition hover:bg-stone-800 disabled:opacity-50";

type Msg = { kind: "ok" | "error"; text: string } | null;

function Section({
  title,
  hint,
  children,
}: {
  title: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-stone-800 bg-stone-900/50 p-6">
      <h2 className="font-display text-xl font-bold">{title}</h2>
      {hint && <p className="mt-1 text-sm text-stone-500">{hint}</p>}
      <div className="mt-5 space-y-3">{children}</div>
    </section>
  );
}

function Notice({ msg }: { msg: Msg }) {
  if (!msg) return null;
  return (
    <p className={`text-sm ${msg.kind === "ok" ? "text-emerald-400" : "text-rose-400"}`}>
      {msg.text}
    </p>
  );
}

function EmailSection({ email }: { email: string }) {
  const { t } = useT();
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await getSupabaseBrowserClient().auth.updateUser({ email: value.trim() });
    setBusy(false);
    setMsg(
      error
        ? { kind: "error", text: error.message }
        : { kind: "ok", text: t("account.email.sent") }
    );
    if (!error) setValue("");
  }

  return (
    <Section title={t("account.email.title")} hint={`${t("account.email.current")}: ${email}`}>
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={t("account.email.new")}
          className={INPUT}
        />
        <button disabled={busy || !value} className={`${BTN} shrink-0`}>
          {t("account.email.change")}
        </button>
      </form>
      <Notice msg={msg} />
    </Section>
  );
}

function PasswordSection() {
  const { t } = useT();
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 8) return setMsg({ kind: "error", text: t("account.pw.min") });
    if (pw !== pw2) return setMsg({ kind: "error", text: t("account.pw.mismatch") });
    setBusy(true);
    const { error } = await getSupabaseBrowserClient().auth.updateUser({ password: pw });
    setBusy(false);
    setMsg(error ? { kind: "error", text: error.message } : { kind: "ok", text: t("account.pw.ok") });
    if (!error) {
      setPw("");
      setPw2("");
    }
  }

  return (
    <Section title={t("account.pw.title")}>
      <form onSubmit={submit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder={t("account.pw.new")} autoComplete="new-password" className={INPUT} />
          <input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} placeholder={t("account.pw.repeat")} autoComplete="new-password" className={INPUT} />
        </div>
        <button disabled={busy || !pw} className={BTN}>
          {t("account.pw.save")}
        </button>
      </form>
      <Notice msg={msg} />
    </Section>
  );
}

function GoogleSection({ identities }: { identities: UserIdentity[] }) {
  const { t } = useT();
  const google = identities.find((i) => i.provider === "google");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  const googleEmail = (google?.identity_data as { email?: string } | undefined)?.email;

  async function link() {
    setBusy(true);
    const { error } = await getSupabaseBrowserClient().auth.linkIdentity({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/account` },
    });
    if (error) {
      setBusy(false);
      setMsg({ kind: "error", text: error.message });
    }
  }

  async function unlink() {
    if (!google) return;
    setBusy(true);
    const { error } = await getSupabaseBrowserClient().auth.unlinkIdentity(google);
    setBusy(false);
    setMsg(
      error
        ? { kind: "error", text: error.message }
        : { kind: "ok", text: t("account.google.unlinked") }
    );
  }

  return (
    <Section
      title="Google"
      hint={
        google
          ? googleEmail
            ? `${t("account.google.linkedWith")} ${googleEmail}.`
            : t("account.google.linked")
          : t("account.google.notLinked")
      }
    >
      <div className="flex flex-wrap gap-3">
        {google ? (
          <>
            <button onClick={unlink} disabled={busy} className={BTN_GHOST}>
              {t("account.google.unlink")}
            </button>
            <button onClick={link} disabled={busy} className={BTN_GHOST}>
              {t("account.google.other")}
            </button>
          </>
        ) : (
          <button onClick={link} disabled={busy} className={BTN}>
            {t("account.google.link")}
          </button>
        )}
      </div>
      {google && identities.length < 2 && (
        <p className="text-xs text-stone-500">
          {t("account.google.only")}
        </p>
      )}
      <p className="text-xs text-stone-600">
        {t("account.google.switch")}
      </p>
      <Notice msg={msg} />
    </Section>
  );
}

function LanguageSection() {
  const { t, locale, setLocale } = useT();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const q = query.trim().toLowerCase();
  const shown = LOCALES.filter(
    (l) =>
      !q ||
      l.native.toLowerCase().includes(q) ||
      l.english.toLowerCase().includes(q) ||
      l.code.startsWith(q)
  );
  const current = LOCALES.find((l) => l.code === locale)!;

  useEffect(() => {
    if (!open) return;
    function onDown(e: MouseEvent) {
      if (!boxRef.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  function choose(code: Locale) {
    setLocale(code);
    setOpen(false);
    setQuery("");
    // Keep the choice on the account so it follows the user to other devices.
    getSupabaseBrowserClient().auth.updateUser({ data: { locale: code } });
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, shown.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter" && shown[cursor]) {
      e.preventDefault();
      choose(shown[cursor].code);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  return (
    <Section title={t("account.lang.title")} hint={t("account.lang.hint")}>
      <div ref={boxRef} className="relative">
        <button
          onClick={() => {
            setOpen((o) => !o);
            setQuery("");
            setCursor(0);
          }}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="flex w-full items-center gap-3 rounded-xl border border-stone-800 bg-stone-950 px-3 py-2.5 text-left text-sm transition hover:border-stone-700"
        >
          <Flag code={current.code} size={24} />
          <span className="font-semibold">{current.native}</span>
          <span className={`ml-auto text-stone-500 transition ${open ? "rotate-180" : ""}`}>▾</span>
        </button>

        {open && (
          <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-stone-700 bg-stone-900 shadow-2xl shadow-black/50">
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCursor(0);
              }}
              onKeyDown={onKeyDown}
              placeholder={t("account.lang.search")}
              className="w-full border-b border-stone-800 bg-transparent px-3 py-2.5 text-sm outline-none placeholder:text-stone-500"
            />
            {shown.length === 0 ? (
              <p className="px-3 py-3 text-sm text-stone-500">{t("account.lang.none")}</p>
            ) : (
              <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
                {shown.map((l, i) => (
                  <li key={l.code}>
                    <button
                      role="option"
                      aria-selected={locale === l.code}
                      onClick={() => choose(l.code)}
                      onMouseEnter={() => setCursor(i)}
                      className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm ${
                        i === cursor ? "bg-stone-800" : ""
                      } ${locale === l.code ? "text-amber-300" : "text-stone-200"}`}
                    >
                      <Flag code={l.code} size={22} />
                      <span className="font-medium">{l.native}</span>
                      {locale === l.code && <IconCheck className="ml-auto text-amber-400" size={16} />}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </Section>
  );
}

const FEEDBACK_KINDS = ["bug", "idea", "opinion"] as const;
type FeedbackKind = (typeof FEEDBACK_KINDS)[number];
const FEEDBACK_PLACEHOLDER = { bug: "account.fb.phBug", idea: "account.fb.phIdea", opinion: "account.fb.phOpinion" } as const;

function FeedbackSection({ userId }: { userId: string }) {
  const { t, locale } = useT();
  const [kind, setKind] = useState<FeedbackKind>("bug");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await getSupabaseBrowserClient()
      .from("feedback")
      .insert({
        user_id: userId,
        kind,
        message: message.trim(),
        locale,
        user_agent: navigator.userAgent.slice(0, 400),
      });
    setBusy(false);
    if (error) {
      setMsg({ kind: "error", text: t("account.fb.error") });
      return;
    }
    setMessage("");
    setMsg({ kind: "ok", text: t("account.fb.sent") });
  }

  return (
    <Section title={t("account.fb.title")} hint={t("account.fb.hint")}>
      <form onSubmit={submit} className="space-y-3">
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-stone-800 bg-stone-950 p-1" role="radiogroup">
          {FEEDBACK_KINDS.map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={kind === k}
              onClick={() => setKind(k)}
              className={`rounded-lg py-2 text-sm font-semibold transition ${
                kind === k ? "bg-stone-800 text-amber-300" : "text-stone-400 hover:text-stone-200"
              }`}
            >
              {t(`account.fb.${k}`)}
            </button>
          ))}
        </div>
        <textarea
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            setMsg(null);
          }}
          required
          minLength={3}
          maxLength={2000}
          rows={4}
          placeholder={t(FEEDBACK_PLACEHOLDER[kind])}
          className={`${INPUT} resize-none leading-relaxed`}
        />
        {kind === "bug" && <p className="text-xs text-stone-500">{t("account.fb.device")}</p>}
        <button type="submit" disabled={busy || message.trim().length < 3} className={BTN}>
          {t("account.fb.send")}
        </button>
        <Notice msg={msg} />
      </form>
    </Section>
  );
}

function AccountContent() {
  const { user, signOut } = useAuth();
  const { t } = useT();
  if (!user) return null;
  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        eyebrow={t("account.eyebrow")}
        title={t("account.title")}
        subtitle={t("account.subtitle")}
      />
      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-2">
        <LanguageSection />
        <EmailSection email={user.email ?? ""} />
        <PasswordSection />
        <GoogleSection identities={user.identities ?? []} />
        <FeedbackSection userId={user.id} />
      </div>
      {/* On desktop the sidebar has its own sign-out; on mobile this is the only one. */}
      <button
        onClick={() => signOut()}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-800 py-3 text-sm font-semibold tracking-wide text-stone-300 uppercase transition hover:bg-stone-900 sm:hidden"
      >
        <IconLogout size={18} />
        {t("nav.signOut")}
      </button>
    </div>
  );
}

export default function AccountPage() {
  return (
    <RequireAuth>
      <AccountContent />
    </RequireAuth>
  );
}
