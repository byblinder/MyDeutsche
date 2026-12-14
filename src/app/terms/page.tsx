import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = { title: "Terms of Service — MyDeutsche" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="December 14, 2026">
      <p>
        By using MyDeutsche (deutsche.arkapp.es) you agree to these terms. If you do not agree, do
        not use the app.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">The service</h2>
      <p>
        MyDeutsche is a free tool for learning German. Content is provided for educational purposes
        and is not an official exam preparation or a guarantee of any exam result.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Your account</h2>
      <p>
        You are responsible for your account and for keeping your sign-in details safe. Do not abuse
        the service, attempt to break it, or use automated tools to overload it.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Availability</h2>
      <p>
        The service is provided &quot;as is&quot;, without warranties. We may change, suspend or
        discontinue it at any time, and we are not liable for losses arising from its use.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Privacy</h2>
      <p>
        Our <a className="text-amber-400 underline" href="/privacy">Privacy Policy</a> explains how
        your data is handled.
      </p>
      <h2 className="pt-2 text-base font-semibold text-stone-100">Contact</h2>
      <p>aleeex.rch@gmail.com</p>
    </LegalPage>
  );
}
