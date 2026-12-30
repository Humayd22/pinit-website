/* eslint-disable @next/next/no-img-element */
import Nav from "@/components/aura/Nav";
import StoreButtons from "@/components/aura/StoreButtons";
import QrCard from "@/components/aura/QrCard";
import SharedPlaceCard from "@/components/aura/SharedPlaceCard";

// Figma 01 · Hero — desktop 893:10967 (1440 × 900), mobile 896:16012 (390 wide).

function Bubble({ children, accent = false, className = "" }: { children: React.ReactNode; accent?: boolean; className?: string }) {
  return (
    <p
      className={`absolute w-fit whitespace-nowrap rounded-[19.36px] px-[17.6px] py-[12.32px] text-[15.84px] leading-[1.2] shadow-[0_5.28px_15.84px_rgba(14,26,43,0.08)] lg:rounded-[22px] lg:px-5 lg:py-[14px] lg:text-[18px] lg:shadow-bubble ${
        accent ? "bg-content-accent text-content-inverse" : "bg-white text-content-primary"
      } ${className}`}
    >
      {children}
    </p>
  );
}

/** A shared place card that is 360 wide on desktop and 86% of that on phones (Figma mobile) */
function ChatCard({ name, meta, className }: { name: string; meta: string; className: string }) {
  return (
    <div className={`absolute right-0 h-[137.6px] w-[309.6px] lg:h-[160px] lg:w-[360px] ${className}`}>
      <SharedPlaceCard name={name} meta={meta} className="origin-top-left scale-[0.86] !max-w-none lg:scale-100" />
    </div>
  );
}

function GroupChat() {
  return (
    <div
      className="relative h-[513px] w-full max-w-[350px] font-body lg:h-[640px] lg:max-w-[560px]"
      aria-label="Example group chat: someone asks for dinner ideas and a friend shares two places from Pinit"
      role="img"
    >
      <p className="text-[14px] font-semibold text-content-secondary">Weekend plans · 4 people</p>
      <Bubble className="left-0 top-[33px] !rounded-[17.93px] !px-[16.3px] !py-[11.4px] !text-[14.67px] lg:top-[40px] lg:!rounded-[22px] lg:!px-5 lg:!py-[14px] lg:!text-[18px]">
        Any recommendations for dinner this weekend?
      </Bubble>
      <Bubble className="left-0 top-[90.64px] lg:top-[118px]">No idea 😅</Bubble>
      <Bubble accent className="right-0 top-[148.28px] lg:top-[206px]">
        Hold on, here’s a few I’ve been wanting to try
      </Bubble>
      <ChatCard name="Berenjak" meta="Persian · Jumeirah, Dubai · Want to go" className="top-[209.92px] lg:top-[284px]" />
      <ChatCard name="Arabian Tea House" meta="Emirati café · Al Fahidi · Want to go" className="top-[361.52px] lg:top-[464px]" />
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background glows, placed against the 1200 content column like Figma */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="relative mx-auto h-full w-full max-w-content">
          <img src="/aura/glow-m-1.svg" alt="" className="absolute left-[-256px] top-[-216px] h-[552px] w-[672px] max-w-none lg:hidden" />
          <img src="/aura/glow-m-2.svg" alt="" className="absolute left-[24px] top-[424px] h-[552px] w-[612px] max-w-none lg:hidden" />
          <img src="/aura/glow-lilac.svg" alt="" className="absolute left-[-430px] top-[-310px] hidden h-[920px] w-[1120px] max-w-none lg:block" />
          <img src="/aura/glow-blue.svg" alt="" className="absolute left-[520px] top-[140px] hidden h-[920px] w-[1020px] max-w-none lg:block" />
        </div>
      </div>

      <div className="relative">
        <Nav />
        <div className="w-full px-5 md:px-8 lg:px-10">
          <div className="mx-auto flex w-full max-w-content flex-col pb-10 pt-[22px] lg:flex-row-reverse lg:justify-between lg:gap-10 lg:pb-[90px] lg:pt-[78px]">
            {/* Text column (first in reading order, right on desktop) */}
            <div className="lg:min-w-0 lg:flex-1 xl:w-[560px] xl:flex-none">
              <h1 className="font-display text-[52px] font-light leading-[0.98] tracking-[-0.02em] text-content-primary lg:text-[clamp(56px,6.11vw,88px)]">
                Be the friend
                <br />
                with the good
                <br />
                spots.
              </h1>
              <p className="mt-5 max-w-[580px] font-body text-[17px] leading-[1.5] text-content-secondary lg:mt-[27px] lg:text-[20px] xl:w-[580px]">
                Pin the places you love and the ones you’re dying to try. Next time someone asks where to go, you’ll have the answer.
              </p>
              <StoreButtons src="home_hero" className="mt-[30px] [--badge-gap:8px] [--badge-s:0.95] lg:mt-9 lg:[--badge-gap:12px] lg:[--badge-s:1]" />
              <QrCard className="mt-5" />
            </div>

            {/* Group chat (below on phones, left on desktop) */}
            <div className="mt-12 lg:mt-0 lg:w-[440px] lg:shrink-0 xl:w-[560px]">
              <GroupChat />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
