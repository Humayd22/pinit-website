/* eslint-disable @next/next/no-img-element */
import StoreButtons from "@/components/aura/StoreButtons";
import QrCard from "@/components/aura/QrCard";
import SharedPlaceCard from "@/components/aura/SharedPlaceCard";
import Reveal from "@/components/motion/Reveal";

// Figma 06 · Download — desktop 896:15906 (band 1360 × 700), mobile 896:16813 (band 350 × 289).
// The tilted place cards only show when the band is wide enough not to cover the heading.
// Motion: the band fades and scales from 98% (900 ms); heading lines at 100/180 ms, body 260,
// buttons 340, QR 420; the floating cards drift in 40px from their side at 300–600 ms.

const vars = (v: Record<string, string>) => v as React.CSSProperties;

const FLOATING = [
  { name: "Ravi Restaurant", meta: "Pakistani · Satwa · Been there ★ 5", rotate: 6, fx: -40, delay: 300, pos: { left: 30.8, top: 125.8 } },
  { name: "3 Fils", meta: "Asian · Jumeirah Fishing Harbour · Want to go", rotate: -5, fx: 40, delay: 400, pos: { right: 43.6, top: 66.2 } },
  { name: "Comptoir 102", meta: "Café · Jumeirah · Been there ★ 5", rotate: -4, fx: -40, delay: 500, pos: { left: 45.2, top: 419 } },
  { name: "Bait Maryam", meta: "Levantine · JLT · Want to go", rotate: 5, fx: 40, delay: 600, pos: { right: 57.6, top: 453.2 } },
];

export default function Download() {
  return (
    <Reveal id="download" aria-labelledby="download-title" className="scroll-mt-4 bg-white px-5 pb-8 pt-12 lg:px-10 lg:py-20">
      <div className="band-in relative mx-auto w-full max-w-[1360px] overflow-hidden rounded-[28px] bg-gradient-to-r from-aura-lilac to-aura-blue px-5 pb-14 pt-14 text-center lg:h-[700px] lg:rounded-panel-lg lg:pt-[170px]">
        <img
          src="/aura/download-ellipse.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[-20px] hidden h-[780px] w-[980px] max-w-none -translate-x-1/2 lg:block"
        />
        {FLOATING.map((c) => (
          <div
            key={c.name}
            aria-hidden="true"
            className="fl absolute hidden min-[1380px]:block"
            style={{ ...c.pos, ...vars({ "--rot": `${c.rotate}deg`, "--fx": `${c.fx}px`, "--d": `${c.delay}ms` }) }}
          >
            <SharedPlaceCard name={c.name} meta={c.meta} width={310} className="opacity-95" />
          </div>
        ))}
        <div className="relative">
          <h2 id="download-title" className="mx-auto max-w-[700px] font-display text-[38px] font-light leading-[1.02] tracking-[-0.02em] text-content-primary lg:text-[72px] lg:leading-none">
            <span className="r block" style={vars({ "--d": "100ms" })}>
              Next time they ask,
            </span>
            <span className="r block" style={vars({ "--d": "180ms" })}>
              you’ll know.
            </span>
          </h2>
          <p style={vars({ "--d": "260ms" })} className="r mt-[14px] font-body text-[16px] text-content-secondary lg:mt-[26px] lg:text-[20px]">Free on iPhone and Android.</p>
          <div className="r" style={vars({ "--d": "340ms" })}>
            <StoreButtons src="home_download" className="mt-6 justify-center [--badge-gap:8px] [--badge-s:0.8075] lg:mt-9 lg:[--badge-gap:12px] lg:[--badge-s:1]" />
          </div>
          <div className="r" style={vars({ "--d": "420ms" })}>
            <QrCard className="mx-auto mt-6" />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
