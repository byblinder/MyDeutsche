"use client";

import { useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import { useT } from "@/components/LanguageProvider";
import { isLocale } from "@/lib/i18n/messages";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

/** Applies the language saved on the account once per signed-in session. */
export default function LocaleSync() {
  const { user } = useAuth();
  const { locale, setLocale } = useT();
  const userId = user?.id;
  const saved = user?.user_metadata?.locale as string | undefined;

  useEffect(() => {
    if (!userId) return;
    if (isLocale(saved)) {
      if (saved !== locale) setLocale(saved);
    } else {
      // First sign-in without a saved choice (e.g. Google): remember the current one.
      getSupabaseBrowserClient().auth.updateUser({ data: { locale } });
    }
    // Only when the signed-in user changes: later manual choices must win.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  return null;
}
