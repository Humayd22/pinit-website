import Hero from "@/components/home/Hero";
import ScreensArc from "@/components/home/ScreensArc";
import BeenThere from "@/components/home/BeenThere";
import Friends from "@/components/home/Friends";
import QuotePause from "@/components/home/QuotePause";
import Download from "@/components/home/Download";
import Footer from "@/components/aura/Footer";
import type { Metadata } from "next";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/storeLinks";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells search engines this is an app, free, on both stores (schema.org MobileApplication)
const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Pinit",
  url: "https://pinit.website",
  description: "Pin the places you love and the ones you’re dying to try, and see where your friends have been.",
  applicationCategory: "TravelApplication",
  operatingSystem: "iOS, Android",
  installUrl: [APP_STORE_URL, PLAY_STORE_URL],
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

// Homepage (Figma "Web / Home — Desktop 1440" 893:10966 and "Mobile 390" 896:16010).
// The previous homepage sections are still in components/ (Hero, Problem, HowItWorks,
// SocialProof, Footer) and can be restored from git if needed.
export default function Home() {
  return (
    <div className="overflow-x-clip bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd) }} />
      <main>
        <Hero />
        <ScreensArc />
        <BeenThere />
        <Friends />
        <QuotePause />
        <Download />
      </main>
      <Footer />
    </div>
  );
}
