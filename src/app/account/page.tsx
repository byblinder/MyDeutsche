"use client";

import { useState } from "react";
import type { UserIdentity } from "@supabase/supabase-js";
import RequireAuth from "@/components/RequireAuth";
import { useAuth } from "@/components/AuthProvider";
import PageHeader from "@/components/PageHeader";
import { IconLogout } from "@/components/icons";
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
        : { kind: "ok", text: "Te hemos enviado un enlace de confirmación. El cambio se aplica al confirmarlo." }
    );
    if (!error) setValue("");
  }

  return (
    <Section title="Correo" hint={`Correo actual: ${email}`}>
      <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
        <input
          type="email"
          required
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Nuevo correo"
          className={INPUT}
        />
        <button disabled={busy || !value} className={`${BTN} shrink-0`}>
          Cambiar correo
        </button>
      </form>
      <Notice msg={msg} />
    </Section>
  );
}

function PasswordSection() {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (pw.length < 6) return setMsg({ kind: "error", text: "Mínimo 6 caracteres." });
    if (pw !== pw2) return setMsg({ kind: "error", text: "Las contraseñas no coinciden." });
    setBusy(true);
    const { error } = await getSupabaseBrowserClient().auth.updateUser({ password: pw });
    setBusy(false);
    setMsg(error ? { kind: "error", text: error.message } : { kind: "ok", text: "Contraseña actualizada." });
    if (!error) {
      setPw("");
      setPw2("");
    }
  }

  return (
    <Section title="Contraseña">
      <form onSubmit={submit} className="space-y-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Nueva contraseña" autoComplete="new-password" className={INPUT} />
          <input type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} placeholder="Repite la contraseña" autoComplete="new-password" className={INPUT} />
        </div>
        <button disabled={busy || !pw} className={BTN}>
          Guardar contraseña
        </button>
      </form>
      <Notice msg={msg} />
    </Section>
  );
}

function GoogleSection({ identities }: { identities: UserIdentity[] }) {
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
        : { kind: "ok", text: "Google desvinculado." }
    );
  }

  return (
    <Section
      title="Google"
      hint={
        google
          ? `Vinculado${googleEmail ? ` con ${googleEmail}` : ""}.`
          : "Vincula tu cuenta de Google para entrar con un clic."
      }
    >
      <div className="flex flex-wrap gap-3">
        {google ? (
          <>
            <button onClick={unlink} disabled={busy} className={BTN_GHOST}>
              Desvincular
            </button>
            <button onClick={link} disabled={busy} className={BTN_GHOST}>
              Usar otra cuenta de Google
            </button>
          </>
        ) : (
          <button onClick={link} disabled={busy} className={BTN}>
            Vincular Google
          </button>
        )}
      </div>
      {google && identities.length < 2 && (
        <p className="text-xs text-stone-500">
          Es tu único método de acceso: para desvincularlo, vincula antes otro método.
        </p>
      )}
      <p className="text-xs text-stone-600">
        Para cambiar de cuenta: desvincula la actual y vincula la nueva (o vincula la nueva primero).
      </p>
      <Notice msg={msg} />
    </Section>
  );
}

function LanguageSection() {
  return (
    <Section title="Idioma de la app" hint="Idioma de la interfaz.">
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-amber-500/15 px-4 py-2 text-sm font-semibold text-amber-300 ring-1 ring-amber-500/40">
          Español
        </span>
        {["English", "Deutsch"].map((l) => (
          <span
            key={l}
            className="cursor-not-allowed rounded-full border border-stone-800 px-4 py-2 text-sm text-stone-600"
          >
            {l} · pronto
          </span>
        ))}
      </div>
    </Section>
  );
}

function AccountContent() {
  const { user, signOut } = useAuth();
  if (!user) return null;
  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        eyebrow="Tu perfil"
        title="Cuenta"
        subtitle="Idioma, acceso y seguridad de tu cuenta."
      />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <LanguageSection />
        <EmailSection email={user.email ?? ""} />
        <PasswordSection />
        <GoogleSection identities={user.identities ?? []} />
      </div>
      <button
        onClick={() => signOut()}
        className="flex items-center gap-2 rounded-xl border border-stone-800 px-4 py-2.5 text-sm font-semibold text-stone-400 transition hover:bg-stone-800 hover:text-stone-200"
      >
        <IconLogout size={16} />
        Salir de la cuenta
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
