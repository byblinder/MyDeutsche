type IconProps = { className?: string; size?: number };

const defaults = { size: 16, className: "shrink-0" };

export function IconEdit({ className, size = defaults.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <path d="M11.5 2.5l2 2L5 13H3v-2L11.5 2.5z" strokeLinejoin="round" />
    </svg>
  );
}

export function IconSparkles({ className, size = defaults.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className ?? defaults.className} aria-hidden>
      <path d="M8 1l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3zM3 9l.5 1.5L5 11l-1.5.5L3 13l-.5-1.5L1 11l1.5-.5L3 9zM13 9l.5 1.5L15 11l-1.5.5L13 13l-.5-1.5L11 11l1.5-.5L13 9z" />
    </svg>
  );
}

export function IconTrash({ className, size = defaults.size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <path d="M3 4h10M6 4V3h4v1M5 4v8h6V4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconDotsVertical({ className, size = 14 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="currentColor" className={className ?? defaults.className} aria-hidden>
      <circle cx="7" cy="2.5" r="1.25" />
      <circle cx="7" cy="7" r="1.25" />
      <circle cx="7" cy="11.5" r="1.25" />
    </svg>
  );
}

export function IconCompass({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <circle cx="10" cy="10" r="7" />
      <path d="M12.5 7.5L9 9 7.5 12.5 11 11 12.5 7.5z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconCards({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <rect x="2" y="5" width="12" height="13" rx="1.5" opacity="0.45" />
      <rect x="5" y="2" width="12" height="13" rx="1.5" />
    </svg>
  );
}

export function IconChart({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <path d="M4 16V10M8 16V6M12 16V9M16 16V4" strokeLinecap="round" />
    </svg>
  );
}

export function IconChat({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <path d="M4 5h12a1 1 0 011 1v7a1 1 0 01-1 1H8l-4 3V6a1 1 0 011-1z" strokeLinejoin="round" />
    </svg>
  );
}

export function IconMic({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <rect x="7" y="3" width="6" height="9" rx="3" />
      <path d="M5 10a5 5 0 0010 0M10 15v2" strokeLinecap="round" />
    </svg>
  );
}

export function IconVolume({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <path d="M3 6h2l3-2v8l-3-2H3V6z" strokeLinejoin="round" />
      <path d="M10 5.5a3 3 0 010 5M11.5 4a5 5 0 010 8" strokeLinecap="round" />
    </svg>
  );
}

export function IconCheck({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" className={className ?? defaults.className} aria-hidden>
      <path d="M3 8.5l3.2 3.2L13 4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconLock({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
      <path d="M5.5 7V5.5a2.5 2.5 0 015 0V7" strokeLinecap="round" />
    </svg>
  );
}

export function IconFlame({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className ?? defaults.className} aria-hidden>
      <path fillRule="evenodd" clipRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177A7.547 7.547 0 016.648 6.61a.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.313-1.172c.628.465 1.35.81 2.133 1a5.99 5.99 0 011.925-3.545 3.75 3.75 0 013.255 3.717z" />
    </svg>
  );
}

export function IconMenu({ className, size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={className ?? defaults.className} aria-hidden>
      <path d="M4 8h16M4 16h10" strokeLinecap="round" />
    </svg>
  );
}

export function IconCoffee({ className, size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className ?? defaults.className} aria-hidden>
      <path d="M4 10h12v5a4 4 0 01-4 4H8a4 4 0 01-4-4v-5z" />
      <path d="M16 11h1.5a2.5 2.5 0 010 5H16" />
      <path d="M8 3.5c0 1.2 1 1.3 1 2.5M12 3.5c0 1.2 1 1.3 1 2.5" />
    </svg>
  );
}

export function IconChevronLeft({ className, size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className ?? defaults.className} aria-hidden>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}

export function IconChevronRight({ className, size = 20 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className ?? defaults.className} aria-hidden>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

export function IconClose({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" className={className ?? defaults.className} aria-hidden>
      <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" strokeLinecap="round" />
    </svg>
  );
}

export function IconArrowRight({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" className={className ?? defaults.className} aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconRepeat({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" className={className ?? defaults.className} aria-hidden>
      <path d="M2.5 7.5V6.5a2 2 0 012-2h8M10.5 2l2.5 2.5L10.5 7M13.5 8.5v1a2 2 0 01-2 2h-8M5.5 14L3 11.5 5.5 9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconSend({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className ?? defaults.className} aria-hidden>
      <path d="M2 2.2l12 5.3a.55.55 0 010 1L2 13.8c-.4.2-.8-.2-.7-.6L2.3 9 9 8 2.3 7 1.3 2.8c-.1-.4.3-.8.7-.6z" />
    </svg>
  );
}

export function IconPlay({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className ?? defaults.className} aria-hidden>
      <path d="M4.5 2.5v11a.5.5 0 00.76.43l9-5.5a.5.5 0 000-.86l-9-5.5a.5.5 0 00-.76.43z" />
    </svg>
  );
}

export function IconStop({ className, size = 16 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" className={className ?? defaults.className} aria-hidden>
      <rect x="3.5" y="3.5" width="9" height="9" rx="1.5" />
    </svg>
  );
}

export function IconLogout({ className, size = 18 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className ?? defaults.className} aria-hidden>
      <path d="M8 3H5a1 1 0 00-1 1v12a1 1 0 001 1h3M12 6l4 4-4 4M16 10H8" />
    </svg>
  );
}
