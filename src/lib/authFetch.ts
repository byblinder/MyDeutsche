"use client";

import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { invalidate } from "@/lib/swr";

/** fetch() that sends the current Supabase session token to our API routes. */
export async function authFetch(input: string, init: RequestInit = {}) {
  const { data } = await getSupabaseBrowserClient().auth.getSession();
  const headers = new Headers(init.headers);
  if (data.session) headers.set("Authorization", `Bearer ${data.session.access_token}`);
  const res = await fetch(input, { ...init, headers });
  // Generating or editing decks/situations changes what the cached lists hold.
  if (res.ok && (init.method ?? "GET") !== "GET") {
    invalidate("decks-cards");
    invalidate("situations");
  }
  return res;
}
