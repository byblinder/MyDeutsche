import type { Locale } from "@/lib/i18n/messages";

/** Round SVG flags (no emoji, so they look the same on every platform). */
function Art({ code }: { code: Locale }) {
  switch (code) {
    case "es":
      return (
        <>
          <rect width="30" height="30" fill="#c60b1e" />
          <rect y="7.5" width="30" height="15" fill="#ffc400" />
        </>
      );
    case "de":
      return (
        <>
          <rect width="30" height="10" fill="#000" />
          <rect y="10" width="30" height="10" fill="#dd0000" />
          <rect y="20" width="30" height="10" fill="#ffce00" />
        </>
      );
    case "fr":
      return (
        <>
          <rect width="10" height="30" fill="#0055a4" />
          <rect x="10" width="10" height="30" fill="#fff" />
          <rect x="20" width="10" height="30" fill="#ef4135" />
        </>
      );
    case "it":
      return (
        <>
          <rect width="10" height="30" fill="#009246" />
          <rect x="10" width="10" height="30" fill="#fff" />
          <rect x="20" width="10" height="30" fill="#ce2b37" />
        </>
      );
    case "pt":
      return (
        <>
          <rect width="12" height="30" fill="#006600" />
          <rect x="12" width="18" height="30" fill="#ff0000" />
          <circle cx="12" cy="15" r="4.5" fill="#ffcc00" />
          <circle cx="12" cy="15" r="2.4" fill="#ff0000" />
        </>
      );
    case "pl":
      return (
        <>
          <rect width="30" height="15" fill="#fff" />
          <rect y="15" width="30" height="15" fill="#dc143c" />
        </>
      );
    case "ru":
      return (
        <>
          <rect width="30" height="10" fill="#fff" />
          <rect y="10" width="30" height="10" fill="#0039a6" />
          <rect y="20" width="30" height="10" fill="#d52b1e" />
        </>
      );
    case "tr":
      return (
        <>
          <rect width="30" height="30" fill="#e30a17" />
          <circle cx="12.5" cy="15" r="7" fill="#fff" />
          <circle cx="14.5" cy="15" r="5.6" fill="#e30a17" />
          <path d="M20.5 15l3.9-1.3-2.4 3.3v-4l2.4 3.3z" fill="#fff" />
        </>
      );
    case "en":
    default:
      return (
        <>
          <rect width="30" height="30" fill="#012169" />
          <path d="M0 0l30 30M30 0L0 30" stroke="#fff" strokeWidth="6" />
          <path d="M0 0l30 30M30 0L0 30" stroke="#c8102e" strokeWidth="2.4" />
          <path d="M15 0v30M0 15h30" stroke="#fff" strokeWidth="10" />
          <path d="M15 0v30M0 15h30" stroke="#c8102e" strokeWidth="6" />
        </>
      );
  }
}

export default function Flag({ code, size = 22 }: { code: Locale; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 30 30"
      className="shrink-0 rounded-full ring-1 ring-white/15"
      aria-hidden
    >
      <clipPath id={`flag-${code}`}>
        <circle cx="15" cy="15" r="15" />
      </clipPath>
      <g clipPath={`url(#flag-${code})`}>
        <Art code={code} />
      </g>
    </svg>
  );
}
