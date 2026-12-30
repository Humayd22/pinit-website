/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";

// Figma 02 · Screens arc — desktop 893:11171 (1440 × 900), mobile 896:16056 (390 × 619).
// Each phone is a Figma export (tilt and shadow included). Positions were found by
// matching each image against Figma's own render of the frame, and are applied as a
// percentage of the frame so the arc keeps its shape as the window narrows. On desktop
// the outer phones hang into the next section, exactly as in Figma.
//
// Motion (30% in view, 1.4 s): all phones rise together from below, stacked behind the
// centre phone and upright (0–700 ms), then fan out to their places and tilt (700–1400 ms),
// centre first, inner pair +60 ms, outer pair +120 ms. Phones never fade.

type Phone = {
  src: string;
  alt: string;
  left: number;
  top: number;
  width: number;
  height: number;
  z: number;
  /** How far the phone is tilted in the image (deg), undone at the start of the fan */
  tilt: number;
  /** 0 = centre, 1 = inner pair, 2 = outer pair */
  ring: 0 | 1 | 2;
};

// Desktop frame 1440 × 900 (px)
const DESKTOP: Phone[] = [
  { src: "/aura/arc/pin-a-place.png", alt: "Pinit’s Pin a place screen with nearby places", left: 0, top: 406, width: 423.5, height: 704, z: 1, tilt: -10, ring: 2 },
  { src: "/aura/arc/place-details.png", alt: "A place in Pinit with photos and what friends thought", left: 1017, top: 406, width: 423.5, height: 704, z: 1, tilt: 10, ring: 2 },
  { src: "/aura/arc/map.png", alt: "Pinit’s map with your pins and your friends’", left: 234, top: 318, width: 441.5, height: 720, z: 2, tilt: -5, ring: 1 },
  { src: "/aura/arc/friends.png", alt: "Pinit’s Friends screen", left: 764, top: 318, width: 441.5, height: 720, z: 2, tilt: 5, ring: 1 },
  { src: "/aura/arc/home.png", alt: "Pinit’s home screen: from friends, recently pinned and categories", left: 512, top: 270, width: 416, height: 743.5, z: 3, tilt: 0, ring: 0 },
];

// Mobile frame 390 × 619
const MOBILE: Phone[] = [
  { src: "/aura/arc/m-map.png", alt: "Pinit’s map with your pins and your friends’", left: 0, top: 236, width: 204.7, height: 383.3, z: 1, tilt: -6, ring: 1 },
  { src: "/aura/arc/m-friends.png", alt: "Pinit’s Friends screen", left: 186, top: 236, width: 204.7, height: 383.3, z: 1, tilt: 6, ring: 1 },
  { src: "/aura/arc/m-home.png", alt: "Pinit’s home screen: from friends, recently pinned and categories", left: 76, top: 203, width: 239, height: 416.3, z: 2, tilt: 0, ring: 0 },
];

/** CSS variables for the fan: offset to the centre phone, the rise distance, the tilt to undo */
function fanVars(p: Phone, centre: Phone, frameH: number): React.CSSProperties {
  const cx = centre.left + centre.width / 2;
  const cy = centre.top + centre.height / 2;
  const px = p.left + p.width / 2;
  const py = p.top + p.height / 2;
  return {
    // Percentages of the phone's own size, so the motion scales with the arc
    "--tx": `${((cx - px) / p.width) * 100}%`,
    "--ty": `${((cy - py) / p.height) * 100}%`,
    "--drop": `${((frameH * 0.91) / p.height) * 100}%`,
    "--rot": `${-p.tilt}deg`,
    "--d": `${p.ring * 60}ms`,
    // While stacked, the side phones are a touch smaller so they hide behind the centre one
    "--sc": `${[1, 0.94, 0.89][p.ring]}`,
  } as React.CSSProperties;
}

function Stage({ phones, frameW, frameH, floorTop, clipBottom, sizes }: {
  phones: Phone[];
  frameW: number;
  frameH: number;
  floorTop: number;
  /** Where rising phones become visible, as a share of the frame height below its bottom edge */
  clipBottom: number;
  sizes: string;
}) {
  const centre = phones.find((p) => p.ring === 0)!;
  return (
    <div
      className="relative w-full"
      style={{ aspectRatio: `${frameW} / ${frameH}`, clipPath: `inset(-100vmax -100vmax ${-clipBottom * 100}% -100vmax)` }}
    >
      {/* "Floor": the pale band the phones stand on, edge to edge. It doesn't move. */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 w-screen -translate-x-1/2 bg-aura-surface-secondary"
        style={{ top: `${(floorTop / frameH) * 100}%` }}
      />
      {phones.map((p) => (
        <Image
          key={p.src}
          src={p.src}
          alt={p.alt}
          width={Math.round(p.width * 2)}
          height={Math.round(p.height * 2)}
          sizes={sizes}
          className="arc-phone absolute h-auto max-w-none will-change-transform"
          style={{
            left: `${(p.left / frameW) * 100}%`,
            top: `${(p.top / frameH) * 100}%`,
            width: `${(p.width / frameW) * 100}%`,
            zIndex: p.z,
            ...fanVars(p, centre, frameH),
          }}
        />
      ))}
    </div>
  );
}

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function ScreensArc() {
  return (
    <Reveal threshold={0.3} id="features" aria-labelledby="arc-title" className="relative z-10 bg-white">
      {/* Mobile and tablet */}
      <div className="relative mx-auto w-full max-w-[560px] lg:hidden">
        <Stage phones={MOBILE} frameW={390} frameH={619} floorTop={400} clipBottom={0} sizes="(max-width: 560px) 62vw, 350px" />
        <div className="absolute inset-x-0 top-0 px-5 pt-16 text-center">
          <h2 id="arc-title" className="r font-display text-[34px] font-light leading-[1.08] tracking-[-0.02em] text-content-primary" style={d(0)}>
            Everything, in
            <br />
            one calm app.
          </h2>
          <p className="r mt-3 font-body text-[16px] text-content-secondary" style={d(80)}>
            Your places, your map, your friends.
          </p>
        </div>
      </div>

      {/* Desktop */}
      <div className="relative mx-auto hidden w-full max-w-[1440px] lg:block">
        {/* Glow behind the centre phone (Figma: 600 × 500 at 420, 380; blur image 920 × 820) */}
        <img
          src="/aura/glow-arc.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute max-w-none"
          style={{ left: `${(260 / 1440) * 100}%`, top: `${(220 / 900) * 100}%`, width: `${(920 / 1440) * 100}%` }}
        />
        {/* Phones end at about y 1120 in the 900-high frame; the rise is hidden below y 1140 */}
        <Stage phones={DESKTOP} frameW={1440} frameH={900} floorTop={640} clipBottom={240 / 900} sizes="31vw" />
        <div className="absolute inset-x-0 top-[96px] px-10 text-center">
          <h2 className="r font-display text-[56px] font-light leading-[1.2] tracking-[-0.02em] text-content-primary" style={d(0)}>
            Everything, in one calm app.
          </h2>
          <p className="r mt-[11px] font-body text-[18px] text-content-secondary" style={d(80)}>
            Your places, your map, your friends.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
