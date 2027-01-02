import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy — MyDeutsche" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="January 2, 2027">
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
          <strong>Learning data:</strong> lessons completed, flashcard review progress, your
          placement test result and your language preference.
        </li>
        <li>
          <strong>Feedback you send:</strong> the message, its type (bug, idea or opinion), the app
          language and your browser&apos;s user agent (browser and device), so we can reproduce bugs.
        </li>
      </ul>
      <h2 className="pt-2 text-base font-semibold text-stone-100">How we use it</h2>
      <p>
        Only to sign you in and to save your progress across devices. We do not sell your data, we
        do not show ads and we do not share it with third parties for marketing.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Voice practice</h2>
      <p>
        When you record yourself (after granting microphone permission), the audio is sent to our
        server and transcribed by Groq so the app can compare it with the phrase. In the
        Pronunciation section your recordings and their transcripts are saved to your account so you
        can replay them and see your progress. Recordings made anywhere else (lessons, voice notes in
        Situations, the placement test) are only transcribed, not stored.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">AI features</h2>
      <p>
        Conversation practice, corrections, pronunciation tips and the writing and speaking parts of
        the placement test send the text you write or say to Groq to generate the answer. It is used
        only to produce that answer.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Processors</h2>
      <p>
        Authentication, the database and stored recordings run on Supabase. The site is hosted on
        AWS. Groq provides speech transcription and the AI features. Google provides the optional
        sign-in. These providers process data only to operate the service.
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
