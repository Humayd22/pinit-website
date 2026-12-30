import Image from "next/image";

// Figma 02 · Screens arc — desktop 893:11171 (1440 × 900), mobile 896:16056 (390 × 619).
// Each phone is a Figma export (tilt and shadow included). Positions were found by
// matching each image against Figma's own render of the frame, and are applied as a
// percentage of the frame so the arc keeps its shape as the window narrows. On desktop the outer phones
// hang into the next section, exactly as in Figma.

type Phone = { src: string; alt: string; left: number; top: number; width: number; height: number; z: number };

// Desktop frame 1440 × 900 (px)
const DESKTOP: Phone[] = [
  { src: "/aura/arc/pin-a-place.png", alt: "Pinit’s Pin a place screen with nearby places", left: 0, top: 406, width: 423.5, height: 704, z: 1 },
  { src: "/aura/arc/place-details.png", alt: "A place in Pinit with photos and what friends thought", left: 1017, top: 406, width: 423.5, height: 704, z: 1 },
  { src: "/aura/arc/map.png", alt: "Pinit’s map with your pins and your friends’", left: 234, top: 318, width: 441.5, height: 720, z: 2 },
  { src: "/aura/arc/friends.png", alt: "Pinit’s Friends screen", left: 764, top: 318, width: 441.5, height: 720, z: 2 },
  { src: "/aura/arc/home.png", alt: "Pinit’s home screen: from friends, recently pinned and categories", left: 512, top: 270, width: 416, height: 743.5, z: 3 },
];

// Mobile frame 390 × 619
const MOBILE: Phone[] = [
  { src: "/aura/arc/m-map.png", alt: "Pinit’s map with your pins and your friends’", left: 0, top: 236, width: 204.7, height: 383.3, z: 1 },
  { src: "/aura/arc/m-friends.png", alt: "Pinit’s Friends screen", left: 186, top: 236, width: 204.7, height: 383.3, z: 1 },
  { src: "/aura/arc/m-home.png", alt: "Pinit’s home screen: from friends, recently pinned and categories", left: 76, top: 203, width: 239, height: 416.3, z: 2 },
];

function Stage({ phones, frameW, frameH, floorTop, sizes, className }: {
  phones: Phone[];
  frameW: number;
  frameH: number;
  floorTop: number;
  sizes: string;
  className: string;
}) {
  return (
    <div className={`relative w-full ${className}`} style={{ aspectRatio: `${frameW} / ${frameH}` }}>
      {/* "Floor": the pale band the phones stand on, edge to edge */}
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
          className="absolute h-auto max-w-none"
          style={{
            left: `${(p.left / frameW) * 100}%`,
            top: `${(p.top / frameH) * 100}%`,
            width: `${(p.width / frameW) * 100}%`,
            zIndex: p.z,
          }}
        />
      ))}
    </div>
  );
}

export default function ScreensArc() {
  return (
    <section id="features" aria-labelledby="arc-title" className="relative z-10 bg-white">
      {/* Mobile and tablet */}
      <div className="relative mx-auto w-full max-w-[560px] lg:hidden">
        <Stage phones={MOBILE} frameW={390} frameH={619} floorTop={400} sizes="(max-width: 560px) 62vw, 350px" className="" />
        <div className="absolute inset-x-0 top-0 px-5 pt-16 text-center">
          <h2 id="arc-title" className="font-display text-[34px] font-light leading-[1.08] tracking-[-0.02em] text-content-primary">
            Everything, in
            <br />
            one calm app.
          </h2>
          <p className="mt-3 font-body text-[16px] text-content-secondary">Your places, your map, your friends.</p>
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
        <Stage phones={DESKTOP} frameW={1440} frameH={900} floorTop={640} sizes="31vw" className="" />
        <div className="absolute inset-x-0 top-[96px] px-10 text-center">
          <h2 className="font-display text-[56px] font-light leading-[1.2] tracking-[-0.02em] text-content-primary">Everything, in one calm app.</h2>
          <p className="mt-[11px] font-body text-[18px] text-content-secondary">Your places, your map, your friends.</p>
        </div>
      </div>
    </section>
  );
}
