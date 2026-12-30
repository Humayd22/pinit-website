/* eslint-disable @next/next/no-img-element */

/** The Pinit mark (Figma "Logo / Mark", 807:32222). Width follows the mark's 5:7 ratio. */
export default function LogoMark({ height = 30, className }: { height?: number; className?: string }) {
  return (
    <img
      src="/aura/logo-mark.svg"
      alt=""
      aria-hidden="true"
      width={(height * 5) / 7}
      height={height}
      className={className}
    />
  );
}

/** Logo mark + "Pinit" (Fraunces Light 23), as in the nav and footer */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[10px] ${className}`}>
      <LogoMark height={30} />
      <span className="font-display text-[23px] font-light leading-none text-content-primary">Pinit</span>
    </span>
  );
}
