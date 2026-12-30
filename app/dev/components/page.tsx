import type { Metadata } from "next";
import Nav from "@/components/aura/Nav";
import Section from "@/components/aura/Section";
import StoreButtons from "@/components/aura/StoreButtons";
import QrCard from "@/components/aura/QrCard";
import SharedPlaceCard from "@/components/aura/SharedPlaceCard";
import Footer from "@/components/aura/Footer";

// Hidden preview of the Aura building blocks. Not linked anywhere; removed in Phase 5.
export const metadata: Metadata = {
  title: "Components | Pinit",
  robots: { index: false, follow: false },
};

const swatches = [
  ["content-primary", "bg-content-primary"],
  ["content-secondary", "bg-content-secondary"],
  ["content-tertiary", "bg-content-tertiary"],
  ["content-accent", "bg-content-accent"],
  ["surface-secondary", "bg-aura-surface-secondary"],
  ["aura-lilac", "bg-aura-lilac"],
  ["aura-blue", "bg-aura-blue"],
  ["tint-lilac", "bg-aura-tint-lilac"],
  ["tint-blue", "bg-aura-tint-blue"],
  ["border", "bg-aura-border"],
];

export default function ComponentsPage() {
  return (
    <div className="min-h-screen bg-white font-body text-content-primary">
      <Nav />
      <Section className="py-12" innerClassName="space-y-12">
        <div>
          <h1 className="font-display text-[88px] font-light leading-[0.98] tracking-[-0.02em]">Be the friend</h1>
          <p className="mt-4 font-display text-[40px] font-light italic">“Found it Monday. Forgot it Friday.”</p>
          <p className="mt-4 text-[20px] leading-[1.5] text-content-secondary">Urbanist 400 body · <span className="font-medium">500</span> · <span className="font-semibold">600</span></p>
        </div>
        <div className="flex flex-wrap gap-4">
          {swatches.map(([name, cls]) => (
            <div key={name} className="text-[12px]">
              <div className={`h-14 w-24 rounded-badge border border-aura-border ${cls}`} />
              <p className="mt-1">{name}</p>
            </div>
          ))}
        </div>
        <StoreButtons src="dev" />
        <QrCard />
        <div className="flex flex-wrap gap-6">
          <SharedPlaceCard name="Berenjak" meta="Persian · Jumeirah, Dubai · Want to go" />
          <SharedPlaceCard name="3 Fils" meta="Asian · Jumeirah Fishing Harbour · Want to go" width={310} />
        </div>
      </Section>
      <Footer />
    </div>
  );
}
