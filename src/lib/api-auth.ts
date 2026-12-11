import "server-only";
import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

/**
 * Validates the Supabase access token sent as `Authorization: Bearer <jwt>`.
 * Returns the user, or a ready 401 response. Every API route that uses the
 * service role key or the AI provider must call this first.
 */
export async function requireUser(req: Request): Promise<{ user: User } | NextResponse> {
  const header = req.headers.get("authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) {
    return NextResponse.json({ error: "Inicia sesión para continuar." }, { status: 401 });
  }
  const { data, error } = await getSupabaseAdminClient().auth.getUser(token);
  if (error || !data.user) {
    return NextResponse.json({ error: "Sesión no válida. Vuelve a iniciar sesión." }, { status: 401 });
  }
  return { user: data.user };
}

/**
 * Per-user rate limit backed by the api_usage table, so it holds across
 * serverless instances. Returns a 429 response when the quota is used up.
 */
export async function rateLimit(
  userId: string,
  kind: string,
  limit: number,
  windowMinutes: number
): Promise<NextResponse | null> {
  const admin = getSupabaseAdminClient();
  const since = new Date(Date.now() - windowMinutes * 60_000).toISOString();
  const { count, error } = await admin
    .from("api_usage")
    .select("id", { count: "exact", head: true })
    .eq("user_id", userId)
    .eq("kind", kind)
    .gte("created_at", since);
  if (error) {
    // Table missing (migration not applied yet): log and keep serving.
    console.error("[rate-limit]", error.message);
    return null;
  }
  if ((count ?? 0) >= limit) {
    return NextResponse.json(
      { error: "Has alcanzado el límite de uso por ahora. Inténtalo más tarde." },
      { status: 429, headers: { "Retry-After": String(windowMinutes * 60) } }
    );
  }
  await admin.from("api_usage").insert({ user_id: userId, kind });
  return null;
}
