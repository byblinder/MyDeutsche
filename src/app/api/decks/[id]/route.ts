import { NextResponse } from "next/server";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";
import { rateLimit, requireUser } from "@/lib/api-auth";

export const dynamic = "force-dynamic";

type RouteContext = { params: Promise<{ id: string }> };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Only AI-generated decks can be edited, and only by their creator. Decks
 * created before ownership was tracked (created_by null) stay editable by
 * any signed-in user; seed decks never are.
 */
async function getEditableDeck(id: string, userId: string) {
  if (!UUID.test(id)) return null;
  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("decks")
    .select("*")
    .eq("id", id)
    .eq("source", "ai")
    .single();
  if (error || !data) return null;
  if (data.created_by && data.created_by !== userId) return null;
  return data;
}

export async function PATCH(req: Request, context: RouteContext) {
  const auth = await requireUser(req);
  if (auth instanceof NextResponse) return auth;
  const limited = await rateLimit(auth.user.id, "deck-edit", 60, 60);
  if (limited) return limited;
  const { id } = await context.params;

  let body: { title?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const title = body.title?.trim().slice(0, 120);
  if (!title) {
    return NextResponse.json({ error: "Indica un título." }, { status: 400 });
  }

  const deck = await getEditableDeck(id, auth.user.id);
  if (!deck) {
    return NextResponse.json({ error: "Mazo no encontrado." }, { status: 404 });
  }

  const supabase = getSupabaseAdminClient();
  const { data, error } = await supabase
    .from("decks")
    .update({ title })
    .eq("id", id)
    .select("*")
    .single();
  if (error) throw error;

  return NextResponse.json({ deck: data });
}

export async function DELETE(req: Request, context: RouteContext) {
  const auth = await requireUser(req);
  if (auth instanceof NextResponse) return auth;
  const limited = await rateLimit(auth.user.id, "deck-edit", 60, 60);
  if (limited) return limited;
  const { id } = await context.params;

  const deck = await getEditableDeck(id, auth.user.id);
  if (!deck) {
    return NextResponse.json({ error: "Mazo no encontrado." }, { status: 404 });
  }

  const supabase = getSupabaseAdminClient();
  const { error } = await supabase.from("decks").delete().eq("id", id);
  if (error) throw error;

  return NextResponse.json({ ok: true });
}
