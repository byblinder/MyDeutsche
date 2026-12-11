"use client";

import { useState } from "react";
import type { UserIdentity } from "@supabase/supabase-js";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import PageHeader from "@/components/PageHeader";
import { useT } from "@/components/LanguageProvider";
import { LOCALES } from "@/lib/i18n/messages";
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
    if (pw.length < 6) return setMsg({ kind: "error", text: t("account.pw.min") });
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
  return (
    <Section title={t("account.lang.title")} hint={t("account.lang.hint")}>
      <div className="flex flex-wrap gap-2">
        {LOCALES.map(({ code, label }) => (
          <button
            key={code}
            onClick={() => setLocale(code)}
            aria-pressed={locale === code}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              locale === code
                ? "bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/40"
                : "border border-stone-800 text-stone-400 hover:bg-stone-800"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </Section>
  );
}

function AccountContent() {
  const { user } = useAuth();
  const { t } = useT();
  if (!user) return null;
  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        eyebrow={t("account.eyebrow")}
        title={t("account.title")}
        subtitle={t("account.subtitle")}
      />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <LanguageSection />
        <EmailSection email={user.email ?? ""} />
        <PasswordSection />
        <GoogleSection identities={user.identities ?? []} />
      </div>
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
