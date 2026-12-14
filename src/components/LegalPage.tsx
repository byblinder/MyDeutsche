import Link from "next/link";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-2xl space-y-4 py-8 text-sm leading-relaxed text-stone-300">
      <Link href="/login" className="text-xs text-stone-500 hover:text-stone-300">
        ← MyDeutsche
      </Link>
      <h1 className="text-2xl font-semibold text-stone-100">{title}</h1>
      <p className="text-xs text-stone-500">Last updated: {updated}</p>
      {children}
    </article>
  );
}
