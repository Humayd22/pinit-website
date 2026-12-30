import Reveal from "@/components/motion/Reveal";

// Motion: the quote rises 24px, the small line 120 ms later.
// Figma 05 · Quote pause — desktop 896:15903 (1440 × 360), mobile 896:16810 (390 × 276).
export default function QuotePause() {
  return (
    <Reveal className="bg-aura-surface-secondary px-[30px] pb-[70px] pt-[70px] text-center md:px-8 lg:px-10 lg:pb-[126px] lg:pt-[110px]">
      <blockquote className="mx-auto max-w-content">
        <p className="r font-display text-[30px] font-light italic leading-[1.23] tracking-[-0.02em] text-content-primary lg:text-[56px] lg:leading-[1.23]">
          “Found it Monday.<br className="md:hidden" /> Forgot it Friday.”
        </p>
      </blockquote>
      <p style={{ "--d": "120ms" } as React.CSSProperties} className="r mx-auto mt-[14px] max-w-[330px] font-body text-[20px] leading-[1.2] text-content-secondary md:max-w-none lg:mt-[31px]">
        Pinit is for every great place you didn’t want to lose.
      </p>
    </Reveal>
  );
}
