"use client";

import { useEffect, useState } from "react";
import SharedPlaceCard from "@/components/aura/SharedPlaceCard";

// The hero's group chat plays like a real conversation (Motion spec, 01 · Hero):
// first bubble at 800 ms, second at 1800, the friend "types" from 2600 to 4200,
// then the reply, then the two shared places at 5000 and 5800. Then it stays still.
// (Slowed down from the spec's timings on 30 Dec: the original felt rushed.)
// Every message is in the HTML from the start; only its visibility is animated.

const TIMES = { b1: 800, b2: 1800, typing: 2600, b3: 4200, c1: 5000, c2: 5800 } as const;
type Step = keyof typeof TIMES;

function Bubble({ children, accent = false, show, className = "" }: { children: React.ReactNode; accent?: boolean; show: boolean; className?: string }) {
  return (
    <p
      className={`bubble-in ${show ? "show" : ""} absolute w-fit whitespace-nowrap rounded-[19.36px] px-[17.6px] py-[12.32px] text-[15.84px] leading-[1.2] shadow-[0_5.28px_15.84px_rgba(14,26,43,0.08)] lg:rounded-[22px] lg:px-5 lg:py-[14px] lg:text-[18px] lg:shadow-bubble ${
        accent ? "origin-bottom-right bg-content-accent text-content-inverse" : "origin-bottom-left bg-white text-content-primary"
      } ${className}`}
    >
      {children}
    </p>
  );
}

/** A shared place card: 360 wide on desktop, 86% of that on phones (Figma mobile) */
function ChatCard({ name, meta, show, className }: { name: string; meta: string; show: boolean; className: string }) {
  return (
    <div className={`card-in ${show ? "show" : ""} absolute right-0 h-[137.6px] w-[309.6px] lg:h-[160px] lg:w-[360px] ${className}`}>
      <SharedPlaceCard name={name} meta={meta} className="origin-top-left scale-[0.86] !max-w-none lg:scale-100" />
    </div>
  );
}

export default function GroupChat() {
  const [shown, setShown] = useState<Set<Step>>(new Set());
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      // No typing dots: the whole conversation simply fades in
      setShown(new Set<Step>(["b1", "b2", "b3", "c1", "c2"]));
      return;
    }
    const show = (s: Step) => setShown((prev) => new Set(prev).add(s));
    const timers = [
      setTimeout(() => show("b1"), TIMES.b1),
      setTimeout(() => show("b2"), TIMES.b2),
      setTimeout(() => setTyping(true), TIMES.typing),
      setTimeout(() => {
        setTyping(false);
        show("b3");
      }, TIMES.b3),
      setTimeout(() => show("c1"), TIMES.c1),
      setTimeout(() => show("c2"), TIMES.c2),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative h-[513px] w-full max-w-[350px] font-body lg:h-[640px] lg:max-w-[560px]">
      <p className="r text-[14px] font-semibold text-content-secondary" style={{ "--d": "500ms" } as React.CSSProperties}>
        Weekend plans · 4 people
      </p>
      <Bubble show={shown.has("b1")} className="left-0 top-[33px] !rounded-[17.93px] !px-[16.3px] !py-[11.4px] !text-[14.67px] lg:top-[40px] lg:!rounded-[22px] lg:!px-5 lg:!py-[14px] lg:!text-[18px]">
        Any recommendations for dinner this weekend?
      </Bubble>
      <Bubble show={shown.has("b2")} className="left-0 top-[90.64px] lg:top-[118px]">
        No idea 😅
      </Bubble>
      <Bubble accent show={shown.has("b3")} className="right-0 top-[148.28px] lg:top-[206px]">
        Hold on, here’s a few I’ve been wanting to try
      </Bubble>
      {/* Typing indicator: only ever shown by JavaScript, never announced */}
      <span
        aria-hidden="true"
        className={`absolute right-0 top-[148.28px] inline-flex origin-bottom-right gap-[5px] rounded-[19.36px] bg-content-accent px-5 py-[16px] shadow-[0_5.28px_15.84px_rgba(14,26,43,0.08)] transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(.16,1,.3,1)] lg:top-[206px] lg:rounded-[22px] lg:py-[18px] ${
          typing ? "opacity-100" : "pointer-events-none translate-y-1 scale-[0.96] opacity-0"
        }`}
      >
        <i className="typing-dot block h-[7px] w-[7px] rounded-full bg-white" />
        <i className="typing-dot block h-[7px] w-[7px] rounded-full bg-white" />
        <i className="typing-dot block h-[7px] w-[7px] rounded-full bg-white" />
      </span>
      <ChatCard show={shown.has("c1")} name="Berenjak" meta="Persian · Jumeirah, Dubai · Want to go" className="top-[209.92px] lg:top-[284px]" />
      <ChatCard show={shown.has("c2")} name="Arabian Tea House" meta="Emirati café · Al Fahidi · Want to go" className="top-[361.52px] lg:top-[464px]" />
    </div>
  );
}
