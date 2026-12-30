import Nav from "@/components/aura/Nav";
import Footer from "@/components/aura/Footer";
import { LEGAL_UPDATED, type LegalBlock } from "@/lib/legal";

// Privacy and terms: the app's legal text in a readable Aura column (680 px, 17 px body, Fraunces headings).
// The words come from lib/legal.ts unchanged; this file only styles them.

export default function LegalPage({ title, blocks, other }: { title: string; blocks: LegalBlock[]; other: { href: string; label: string } }) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Nav />
      <main className="flex-1 px-5 pb-20 pt-10 font-body md:px-8 lg:pt-16">
        <article className="mx-auto max-w-[680px]">
          <h1 className="font-display text-[44px] font-light leading-[1.05] tracking-[-0.02em] text-content-primary lg:text-[56px]">{title}</h1>
          <p className="mt-4 text-[15px] text-content-tertiary">Last updated {LEGAL_UPDATED}</p>
          {blocks.map((b, i) => {
            switch (b.kind) {
              case "heading":
                return (
                  <h2 key={i} className="mt-12 font-display text-[26px] font-light leading-[1.2] text-content-primary">
                    {b.text}
                  </h2>
                );
              case "subheading":
                return (
                  <h3 key={i} className="mt-6 text-[17px] font-semibold leading-[1.5] text-content-primary">
                    {b.text}
                  </h3>
                );
              case "important":
                return (
                  <p key={i} className="mt-4 whitespace-pre-line text-[17px] font-semibold leading-[1.6] text-content-primary">
                    {b.text}
                  </p>
                );
              default:
                return (
                  <p key={i} className="mt-4 whitespace-pre-line text-[17px] leading-[1.6] text-content-secondary">
                    {b.text}
                  </p>
                );
            }
          })}
          <p className="mt-16 text-[15px] text-content-tertiary">
            See also our{" "}
            <a href={other.href} className="font-semibold text-content-primary underline underline-offset-2">
              {other.label}
            </a>
            . Questions? <a href="/support" className="font-semibold text-content-primary underline underline-offset-2">Get support</a>.
          </p>
        </article>
      </main>
      <Footer />
    </div>
  );
}
