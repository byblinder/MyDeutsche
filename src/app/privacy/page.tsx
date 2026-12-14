import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy — MyDeutsche" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="December 14, 2026">
      <p>
        MyDeutsche (deutsche.arkapp.es) is a free app for learning German. This page explains what
        data it uses and why.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Data we collect</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>
          <strong>Account data:</strong> your email address and, if you sign in with Google, your
          name and profile picture as provided by Google. We never receive your Google password.
        </li>
        <li>
          <strong>Learning data:</strong> lessons completed, flashcard review progress and your
          language preference.
        </li>
      </ul>
      <h2 className="pt-2 text-base font-semibold text-stone-100">How we use it</h2>
      <p>
        Only to sign you in and to save your progress across devices. We do not sell your data, we
        do not show ads and we do not share it with third parties for marketing.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Voice practice</h2>
      <p>
        Pronunciation exercises use your browser&apos;s speech recognition after you grant
        microphone permission. Depending on your browser, audio may be processed by the browser
        vendor&apos;s speech service. MyDeutsche does not record or store your audio.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Processors</h2>
      <p>
        Authentication and the database run on Supabase. The site is hosted on AWS. Google provides
        the optional sign-in. These providers process data only to operate the service.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Your rights</h2>
      <p>
        You can ask us to access, correct or delete your account and all associated data at any
        time. Deleted accounts are removed from our database.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Contact</h2>
      <p>aleeex.rch@gmail.com</p>
    </LegalPage>
  );
}
