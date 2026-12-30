/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";

// Figma 04 · Friends — desktop 893:15495 (1440 × 820), mobile 896:16608.
// Motion: eyebrow, heading, body and bullets rise 24px, 60 ms apart; the map panel rises 40px
// at 100 ms over 800 ms while the map settles from 106%; friend cards at 700 / 1000 / 1300 ms.

const vars = (v: Record<string, string>) => v as React.CSSProperties;

type Chip = { delay: number; initial: string; title: string; sub: string; desktop: { left: number; top: number }; mobile: { left: number; top: number } };

const CHIPS: Chip[] = [
  { delay: 700, initial: "S", title: "Sara has been", sub: "★ 5 · “get the lamb”", desktop: { left: 70, top: 90 }, mobile: { left: 16, top: 24 } },
  { delay: 1000, initial: "O", title: "Omar wants to go", sub: "Saved 2 days ago", desktop: { left: 330, top: 330 }, mobile: { left: 94, top: 150 } },
  { delay: 1300, initial: "Y", title: "You’ve been", sub: "Tom&Serg · ★ 4", desktop: { left: 24, top: 540 }, mobile: { left: 16, top: 262 } },
];

function FriendChip({ chip }: { chip: Chip }) {
  return (
    <div
      className="friend-chip chip-in absolute h-[70px] w-[240px] rounded-[18px] bg-white font-body shadow-[0_8px_24px_rgba(14,26,43,0.12)]"
      style={
        {
          "--m-left": `${chip.mobile.left}px`,
          "--m-top": `${chip.mobile.top}px`,
          // Desktop: left as a share of the 640 panel so chips stay inside narrower panels
          "--d-left": `${(chip.desktop.left / 640) * 100}%`,
          "--d-top": `${chip.desktop.top}px`,
          "--d": `${chip.delay}ms`,
        } as React.CSSProperties
      }
    >
      <span aria-hidden="true" className="absolute left-4 top-[17px] flex h-9 w-9 items-center justify-center rounded-full bg-aura-lilac text-[14px] font-semibold text-content-accent">
        {chip.initial}
      </span>
      <p className="absolute left-16 top-[14px] whitespace-nowrap text-[15px] font-semibold leading-[18px] text-content-primary">{chip.title}</p>
      <p className="absolute left-16 top-[36px] whitespace-nowrap text-[13px] leading-[16px] text-content-secondary">{chip.sub}</p>
    </div>
  );
}

const BULLETS = ["Their pins, beside yours", "See who’s been before you go", "Private by default — you choose what they see"];

export default function Friends() {
  return (
    <Reveal id="friends" aria-labelledby="friends-title" className="relative overflow-hidden bg-white px-5 pb-[72px] pt-[72px] md:px-8 lg:px-10 lg:py-[100px]">
      <div className="relative mx-auto flex w-full max-w-content flex-col lg:flex-row lg:items-start lg:justify-between lg:gap-10 xl:gap-[60px]">
        {/* Glow behind the map (Figma: 700 × 600 at 640, 140 → blur image 1020 × 920) */}
        <img src="/aura/glow-friends.svg" alt="" aria-hidden="true" className="pointer-events-none absolute left-[360px] top-[-120px] hidden h-[920px] w-[1020px] max-w-none lg:block" />

        <div className="relative lg:w-[400px] lg:shrink-0 lg:pt-[150px] xl:w-[500px]">
          <p className="r font-display text-[12px] font-light leading-4 text-content-secondary">Friends</p>
          <h2 id="friends-title" style={vars({ "--d": "60ms" })} className="r mt-[6px] font-display text-[34px] font-light leading-[1.08] tracking-[-0.02em] text-content-primary lg:mt-[14px] lg:text-[52px]">
            See where your friends have been.
          </h2>
          <p style={vars({ "--d": "120ms" })} className="r mt-4 font-body text-[16px] leading-[1.5] text-content-secondary lg:mt-[38px] lg:text-[18px]">
            Invite friends and their pins show up on your map. When someone asks for a recommendation, you’ll actually have one.
          </p>
          <ul className="-mr-2 mt-5 flex flex-col gap-[17px] font-body text-[16px] leading-[19px] text-content-primary lg:mt-[58px]">
            {BULLETS.map((b, i) => (
              <li key={b} className="r flex items-center gap-3" style={vars({ "--d": `${180 + i * 60}ms` })}>
                <img src="/aura/dot.svg" alt="" aria-hidden="true" width={8} height={8} className="ml-[2px]" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <div
          style={vars({ "--d": "100ms", "--dist": "40px", "--dur": "800ms" })}
          className="r relative mt-9 h-[380px] w-full overflow-hidden rounded-card-lg bg-aura-surface-secondary shadow-[0_24px_60px_rgba(14,26,43,0.12)] lg:mt-0 lg:h-[620px] lg:max-w-[640px] lg:rounded-panel"
          role="img"
          aria-label="A Pinit map with friends’ pins: Sara has been and rated it 5 stars, Omar wants to go, and you’ve been to Tom&Serg"
        >
          <Image
            src="/aura/friends-map.png"
            alt=""
            width={1280}
            height={1240}
            sizes="(min-width: 768px) 728px, 640px"
            className="map-settle absolute left-[-150px] top-0 h-auto w-[640px] max-w-none md:left-0 md:w-full md:min-w-[640px]"
          />
          {CHIPS.map((c) => (
            <FriendChip key={c.initial} chip={c} />
          ))}
        </div>
      </div>
    </Reveal>
  );
}
