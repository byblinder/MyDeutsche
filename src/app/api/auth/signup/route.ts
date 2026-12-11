import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { isLocale } from "@/lib/i18n/messages";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Sign-up goes through the server so we can refuse disposable e-mail
 * addresses with a clear message. A database trigger on auth.users enforces
 * the same list, so calling Supabase directly does not bypass it.
 */
export async function POST(req: Request) {
  let body: { email?: string; password?: string; locale?: string; captchaToken?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ code: "invalid" }, { status: 400 });
  }

  const email = body.email?.trim().toLowerCase() ?? "";
  const password = body.password ?? "";
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ code: "invalid_email" }, { status: 400 });
  }
  if (password.length < 8 || password.length > 128) {
    return NextResponse.json({ code: "weak_password" }, { status: 400 });
  }

  const domain = email.split("@")[1];
  const parents = domain.split(".").map((_, i, parts) => parts.slice(i).join("."));
  const { data: blocked } = await getSupabaseAdminClient()
    .from("blocked_email_domains")
    .select("domain")
    .in("domain", parents)
    .limit(1);
  if (blocked && blocked.length > 0) {
    return NextResponse.json({ code: "disposable_email" }, { status: 400 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false } }
  );
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: isLocale(body.locale) ? { locale: body.locale } : undefined,
      captchaToken: body.captchaToken,
    },
  });
  if (error) {
    const message = error.message.toLowerCase();
    if (message.includes("disposable_email")) {
      return NextResponse.json({ code: "disposable_email" }, { status: 400 });
    }
    if (message.includes("captcha")) {
      return NextResponse.json({ code: "captcha" }, { status: 400 });
    }
    return NextResponse.json({ code: "signup_failed", message: error.message }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
