"use client";

import { getSupabaseBrowserClient } from "@/lib/supabase/client";

/** fetch() that sends the current Supabase session token to our API routes. */
export async function authFetch(input: string, init: RequestInit = {}) {
  const { data } = await getSupabaseBrowserClient().auth.getSession();
  const headers = new Headers(init.headers);
  if (data.session) headers.set("Authorization", `Bearer ${data.session.access_token}`);
  return fetch(input, { ...init, headers });
}
