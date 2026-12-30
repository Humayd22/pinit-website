/* eslint-disable @next/next/no-img-element */
import Reveal from "@/components/motion/Reveal";

// Figma 03 · Been there vs Want to go — desktop 893:15460, mobile 896:16569.
// The two cards are drawn at 530 × 400 in Figma and shrink in proportion on smaller
// screens (mobile is 350 wide), so every size is in container-width units (cqw):
// 1px at full size = 100/530 cqw.
//
// Motion: heading lines and body at 0/80/160 ms; cards rise 32px at 240/340 ms and their pin
// icons settle from 85%; list rows rise 10px from 480 ms, 60 ms apart; each tag fades in 250 ms
// after its row.

const u = (px: number) => `${(px * 100) / 530}cqw`;
const vars = (v: Record<string, string>) => v as React.CSSProperties;

type Row = { name: string; meta: string; tag: string };

function PinBadge({ kind, delay }: { kind: "been" | "want"; delay: number }) {
  const been = kind === "been";
  return (
    <span
      className={`pin-settle absolute flex items-center justify-center rounded-full drop-shadow-[0_2px_3px_rgba(14,26,43,0.18)] ${
        been ? "border-white bg-aura-brand" : "border-aura-brand bg-white"
      }`}
      style={{ left: u(32), top: u(32), width: u(32), height: u(32), borderWidth: u(been ? 2 : 1.5), borderStyle: "solid", ...vars({ "--d": `${delay}ms` }) }}
    >
      <img src={been ? "/aura/pin-been.svg" : "/aura/pin-want.svg"} alt="" style={{ width: u(14), height: u(14) }} />
    </span>
  );
}

function ListCard({ kind, title, subtitle, rows, tagClass, index }: {
  index: number;
  kind: "been" | "want";
  title: string;
  subtitle: string;
  rows: Row[];
  tagClass: string;
}) {
  const cardDelay = 240 + index * 100;
  return (
    <div className="r w-full max-w-[530px] [container-type:inline-size]" style={vars({ "--d": `${cardDelay}ms`, "--dist": "32px" })}>
      <div
        className="relative w-full overflow-hidden bg-white font-body shadow-[0_10px_30px_rgba(14,26,43,0.08)]"
        style={{ aspectRatio: "530 / 400", borderRadius: u(24) }}
      >
        <PinBadge kind={kind} delay={cardDelay + 200} />
        <h3 className="absolute whitespace-nowrap font-display font-light leading-[1.2] text-content-primary" style={{ left: u(78), top: u(34), fontSize: u(30) }}>
          {title}
        </h3>
        <p className="absolute whitespace-nowrap leading-[1.2] text-content-tertiary" style={{ left: u(32), top: u(88), fontSize: u(14) }}>
          {subtitle}
        </p>
        <ul>
          {rows.map((r, i) => {
            const y = 136 + i * 84;
            const rowDelay = 480 + index * 100 + i * 60;
            const row = vars({ "--d": `${rowDelay}ms`, "--dist": "10px" });
            return (
              <li key={r.name}>
                <span aria-hidden="true" className="r absolute bg-aura-border" style={{ left: u(32), top: u(y), width: u(466), height: "1px", ...row }} />
                <span className="r absolute whitespace-nowrap font-display font-light leading-[1.2] text-content-primary" style={{ left: u(32), top: u(y + 18), fontSize: u(22), ...row }}>
                  {r.name}
                </span>
                <span className="r absolute whitespace-nowrap leading-[1.2] text-content-secondary" style={{ left: u(32), top: u(y + 50), fontSize: u(14), ...row }}>
                  {r.meta}
                </span>
                <span className={`tag-fade absolute whitespace-nowrap font-semibold leading-[1.2] ${tagClass}`} style={{ right: u(32), top: u(y + 30), fontSize: u(14), ...vars({ "--d": `${rowDelay + 250}ms` }) }}>
                  {r.tag}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function BeenThere() {
  return (
    <Reveal aria-labelledby="been-title" className="bg-aura-surface-secondary px-5 pb-12 pt-6 md:px-8 lg:px-10 lg:pb-20 lg:pt-[282px]">
      <div className="mx-auto w-full max-w-content text-center">
        <h2 id="been-title" className="font-display text-[26px] font-light leading-[1.1] tracking-[-0.02em] text-content-primary lg:text-[52px] lg:leading-[1.08]">
          <span className="r block">Remember where you’ve been.</span>
          <span className="r block" style={vars({ "--d": "80ms" })}>
            Plan where you’re going.
          </span>
        </h2>
        <p style={vars({ "--d": "160ms" })} className="r mx-auto mt-[14px] max-w-[640px] font-body text-[16px] leading-[1.5] text-content-secondary lg:mt-7 lg:text-[18px]">
          Every pin is one or the other, so your list is always ready, whether you’re reminiscing or deciding where to eat.
        </p>
      </div>
      <div className="mx-auto mt-[46px] flex w-full max-w-[1100px] flex-col items-center gap-4 lg:mt-[50px] lg:flex-row lg:items-start lg:justify-center lg:gap-10">
        <ListCard
          index={0}
          kind="been"
          title="Been there"
          subtitle="Places you loved (or didn’t)"
          tagClass="text-content-primary"
          rows={[
            { name: "Orfali Bros Bistro", meta: "Middle Eastern · Wasl 51", tag: "★ 5" },
            { name: "Al Ustad Special Kebab", meta: "Kebab · Al Musalla", tag: "★ 5" },
            { name: "Tom&Serg", meta: "Café · Al Quoz", tag: "★ 4" },
          ]}
        />
        <ListCard
          index={1}
          kind="want"
          title="Want to go"
          subtitle="Places you’re saving for later"
          tagClass="text-content-accent"
          rows={[
            { name: "Berenjak", meta: "Persian · Jumeirah", tag: "Sara’s pick" },
            { name: "Arabian Tea House", meta: "Emirati café · Al Fahidi", tag: "Saved Monday" },
            { name: "Kulture House", meta: "Café · Jumeirah", tag: "From Omar" },
          ]}
        />
      </div>
    </Reveal>
  );
}
