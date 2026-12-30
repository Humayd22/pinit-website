/** Figma "How it works": three numbered steps on a pale card */
export default function HowItWorks({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <div className="flex w-full flex-col gap-[14px] rounded-card-md bg-aura-surface-secondary p-5">
      <p className="text-[13px] font-semibold tracking-[0.08em] text-content-secondary">How it works</p>
      <ol className="flex flex-col gap-[14px]">
        {steps.map((s, i) => (
          <li key={s.title} className="flex items-start gap-3">
            <span className="flex size-[26px] shrink-0 items-center justify-center rounded-[13px] bg-aura-tint-lilac text-[12px] font-semibold">
              {i + 1}
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
              <span className="text-[15px] font-semibold">{s.title}</span>
              <span className="text-[13px] leading-[1.4] text-content-secondary">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
