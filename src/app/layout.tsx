import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { cookies, headers } from "next/headers";
import { LanguageProvider } from "@/components/LanguageProvider";
import { isLocale, pickLocale } from "@/lib/i18n/messages";
import { AuthProvider } from "@/components/AuthProvider";
import NavBar from "@/components/NavBar";
import LocaleSync from "@/components/LocaleSync";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MyDeutsche — Aprende alemán de verdad",
  description:
    "Aprende alemán A1-B2: lecciones cortas, repaso espaciado diario, audio nativo, situaciones reales y pronunciación.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "MyDeutsche",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0c0a09",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const saved = (await cookies()).get("locale")?.value;
  const h = await headers();
  const country =
    h.get("cloudfront-viewer-country") ?? h.get("x-vercel-ip-country") ?? h.get("cf-ipcountry");
  const locale = isLocale(saved) ? saved : pickLocale(h.get("accept-language"), country);

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="group/body flex min-h-dvh flex-col bg-stone-950 text-stone-100">
        <LanguageProvider initialLocale={locale}>
        <AuthProvider>
          <LocaleSync />
          <NavBar />
          <main className="w-full flex-1 sm:pl-60">
            <div className="mx-auto w-full max-w-7xl px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] group-has-[[data-bottom-nav]]/body:pb-28 sm:px-8 sm:pb-10 sm:pt-8 sm:group-has-[[data-bottom-nav]]/body:pb-10">
              {children}
            </div>
          </main>
          <ServiceWorkerRegister />
        </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
