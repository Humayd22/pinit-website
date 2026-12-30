import LogoMark from "./LogoMark";

interface SharedPlaceCardProps {
  name: string;
  /** e.g. "Persian · Jumeirah, Dubai · Want to go" */
  meta: string;
  /** Card width in px (Figma: 360 in the hero, 310 floating in the download panel) */
  width?: number;
  className?: string;
  style?: React.CSSProperties;
}

/** Figma "Shared place card": lilac header with the mark and "Shared from Pinit", then the place */
export default function SharedPlaceCard({ name, meta, width = 360, className = "", style }: SharedPlaceCardProps) {
  return (
    <div
      className={`h-[160px] max-w-full overflow-hidden rounded-card-lg bg-white text-left font-body shadow-card ${className}`}
      style={{ width, ...style }}
    >
      <div className="flex h-[70px] items-center gap-4 bg-aura-lilac px-5">
        <LogoMark height={34} />
        <p className="text-[14px] font-semibold text-content-primary">Shared from Pinit</p>
      </div>
      <div className="px-5 pt-[14px]">
        <p className="truncate font-display text-[28px] font-light leading-[34px] text-content-primary">{name}</p>
        <p className="mt-[6px] whitespace-nowrap text-[14px] leading-[17px] text-content-secondary">{meta}</p>
      </div>
    </div>
  );
}
