import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MyDeutsche — Learn German A1–B2",
  description:
    "MyDeutsche is a free app for learning German from A1 to B2: short lessons, daily spaced-repetition review, native audio, real-life situations and pronunciation practice.",
};

const FEATURES = [
  ["Lessons A1–B2", "Short, structured lessons from beginner to upper-intermediate, with exam-style practice."],
  ["Daily review", "Flashcards with spaced repetition so vocabulary actually sticks."],
  ["Real situations", "Everyday conversations: shopping, work, travel, appointments."],
  ["Pronunciation", "Record yourself, get a score and see which words to improve."],
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-2xl space-y-8 py-12 text-stone-300">
      <header className="space-y-3">
        <h1 className="font-display text-4xl font-bold text-stone-100">MyDeutsche</h1>
        <p className="text-lg">
          A free web app to learn German from A1 to B2. Sign in with Google or email to save your
          progress across devices.
        </p>
        <Link
          href="/login"
          className="inline-block rounded-full bg-amber-500 px-5 py-2 text-sm font-semibold text-stone-950 hover:bg-amber-400"
        >
          Sign in / Get started
        </Link>
      </header>
      <ul className="grid gap-3 sm:grid-cols-2">
        {FEATURES.map(([title, text]) => (
          <li key={title} className="rounded-2xl border border-stone-800 bg-stone-900/50 p-4">
            <h2 className="font-semibold text-stone-100">{title}</h2>
            <p className="mt-1 text-sm">{text}</p>
          </li>
        ))}
      </ul>
      <footer className="flex gap-4 text-sm text-stone-500">
        <Link href="/privacy" className="hover:text-stone-300">Privacy Policy</Link>
        <Link href="/terms" className="hover:text-stone-300">Terms of Service</Link>
      </footer>
    </main>
  );
}
