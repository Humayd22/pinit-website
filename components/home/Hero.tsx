/* eslint-disable @next/next/no-img-element */
import Nav from "@/components/aura/Nav";
import StoreButtons from "@/components/aura/StoreButtons";
import QrCard from "@/components/aura/QrCard";
import Reveal from "@/components/motion/Reveal";
import GroupChat from "./GroupChat";

// Figma 01 · Hero — desktop 893:10967 (1440 × 900), mobile 896:16012 (390 wide).
// Motion: plays on page load (nav, headline lines at 0/80/160 ms, body 240, buttons 320,
// QR 400, glows over 1.2 s; the chat runs on its own clock in GroupChat).

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Hero() {
  return (
    <Reveal playOnLoad className="relative overflow-hidden bg-white">
      {/* Background glows, placed against the 1200 content column like Figma */}
      <div aria-hidden="true" className="glow-fade pointer-events-none absolute inset-0">
        <div className="relative mx-auto h-full w-full max-w-content">
          <img src="/aura/glow-m-1.svg" alt="" className="absolute left-[-256px] top-[-216px] h-[552px] w-[672px] max-w-none lg:hidden" />
          <img src="/aura/glow-m-2.svg" alt="" className="absolute left-[24px] top-[424px] h-[552px] w-[612px] max-w-none lg:hidden" />
          <img src="/aura/glow-lilac.svg" alt="" className="absolute left-[-430px] top-[-310px] hidden h-[920px] w-[1120px] max-w-none lg:block" />
          <img src="/aura/glow-blue.svg" alt="" className="absolute left-[520px] top-[140px] hidden h-[920px] w-[1020px] max-w-none lg:block" />
        </div>
      </div>

      <div className="relative">
        <div className="r" style={{ "--dist": "0px" } as React.CSSProperties}>
          <Nav />
        </div>
        <div className="w-full px-5 md:px-8 lg:px-10">
          <div className="mx-auto flex w-full max-w-content flex-col pb-10 pt-[22px] lg:flex-row-reverse lg:justify-between lg:gap-10 lg:pb-[90px] lg:pt-[78px]">
            {/* Text column (first in reading order, right on desktop) */}
            <div className="lg:min-w-0 lg:flex-1 xl:w-[560px] xl:flex-none">
              <h1 className="font-display text-[52px] font-light leading-[0.98] tracking-[-0.02em] text-content-primary lg:text-[clamp(56px,6.11vw,88px)]">
                <span className="r block" style={d(0)}>Be the friend</span>
                <span className="r block" style={d(80)}>with the good</span>
                <span className="r block" style={d(160)}>spots.</span>
              </h1>
              <p className="r mt-5 max-w-[580px] font-body text-[17px] leading-[1.5] text-content-secondary lg:mt-[27px] lg:text-[20px] xl:w-[580px]" style={d(240)}>
                Pin the places you love and the ones you’re dying to try. Next time someone asks where to go, you’ll have the answer.
              </p>
              <div className="r" style={d(320)}>
                <StoreButtons src="home_hero" className="mt-[30px] [--badge-gap:8px] [--badge-s:0.95] lg:mt-9 lg:[--badge-gap:12px] lg:[--badge-s:1]" />
              </div>
              <div className="r" style={d(400)}>
                <QrCard className="mt-5" />
              </div>
            </div>

            {/* Group chat (below on phones, left on desktop) */}
            <div
              className="mt-12 lg:mt-0 lg:w-[440px] lg:shrink-0 xl:w-[560px]"
              role="group"
              aria-label="Example group chat: someone asks for dinner ideas and a friend shares two places from Pinit"
            >
              <GroupChat />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
