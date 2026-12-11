"use client";

import Flag from "@/components/Flag";
import { useT } from "@/components/LanguageProvider";
import { LOCALES, type Locale } from "@/lib/i18n/messages";

const QUICK: Locale[] = ["es", "en"];

/** Compact language picker for the login screen: Spanish, English and the active language. */
export default function LanguageQuickSwitch() {
  const { locale, setLocale } = useT();
  const codes = QUICK.includes(locale) ? QUICK : [locale, ...QUICK];

  return (
    <div className="flex items-center gap-1 rounded-full border border-stone-800 bg-stone-900/70 p-1">
      {codes.map((code) => {
        const info = LOCALES.find((l) => l.code === code)!;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={locale === code}
            title={info.native}
            className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold tracking-wide uppercase transition ${
              locale === code
                ? "bg-amber-500 text-stone-950"
                : "text-stone-400 hover:text-stone-200"
            }`}
          >
            <Flag code={code} size={16} />
            {code}
          </button>
        );
      })}
    </div>
  );
}
