import type { Metadata } from "next";
import Nav from "@/components/aura/Nav";
import Footer from "@/components/aura/Footer";

// pinit.website/support: the support URL for the App Store and Google Play listings.

export const metadata: Metadata = {
  title: "Support · Pinit",
  description: "Help with Pinit, and how to reach us.",
  alternates: { canonical: "/support" },
};

const EMAIL = "pinit.location@gmail.com";

export default function SupportPage() {
  const h2 = "mt-12 font-display text-[28px] font-light leading-[1.2] text-content-primary";
  const p = "mt-4 text-[17px] leading-[1.6] text-content-secondary";
  const a = "font-semibold text-content-primary underline underline-offset-2";
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Nav />
      <main className="flex-1 px-5 pb-20 pt-10 font-body md:px-8 lg:pt-16">
        <div className="mx-auto max-w-[680px]">
          <h1 className="font-display text-[44px] font-light leading-[1.05] tracking-[-0.02em] text-content-primary lg:text-[56px]">Support</h1>
          <p className={p}>
            Pinit is where you keep the places you love and the ones you’re dying to try. Pin them to your map, sort them into
            categories, share them with friends, and see where your friends have been. It’s free on iPhone and Android.
          </p>

          <h2 className={h2}>Get in touch</h2>
          <p className={p}>
            Questions, problems or ideas? Email us:{" "}
            <a href={`mailto:${EMAIL}`} className={a}>
              {EMAIL}
            </a>
          </p>
          <p className="mt-3 select-all text-[15px] text-content-tertiary">{EMAIL}</p>

          <h2 className={h2}>Your data</h2>
          <p className={p}>
            You can read how Pinit uses your data in the{" "}
            <a href="/privacy" className={a}>
              privacy policy
            </a>
            , and the rules for using Pinit in the{" "}
            <a href="/terms" className={a}>
              terms
            </a>
            . Both are also in the app, under “Terms &amp; privacy policy”. You can delete your account at any time from your profile in the app.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
