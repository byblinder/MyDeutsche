export default function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="space-y-2">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stone-500">
        {eyebrow}
      </p>
      <h1 className="font-display text-4xl leading-none font-bold tracking-tight">{title}</h1>
      {subtitle && <p className="hidden max-w-2xl text-stone-400 sm:block">{subtitle}</p>}
    </header>
  );
}
