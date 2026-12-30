import Hero from "@/components/home/Hero";
import ScreensArc from "@/components/home/ScreensArc";
import BeenThere from "@/components/home/BeenThere";
import Friends from "@/components/home/Friends";
import QuotePause from "@/components/home/QuotePause";
import Download from "@/components/home/Download";
import Footer from "@/components/aura/Footer";

// Homepage (Figma "Web / Home — Desktop 1440" 893:10966 and "Mobile 390" 896:16010).
// The previous homepage sections are still in components/ (Hero, Problem, HowItWorks,
// SocialProof, Footer) and can be restored from git if needed.
export default function Home() {
  return (
    <div className="overflow-x-clip bg-white">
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
