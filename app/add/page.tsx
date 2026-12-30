/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import LinkShell from "@/components/links/LinkShell";
import { GetAppButton, OpenInApp } from "@/components/links/LinkActions";
import GetPinit from "@/components/links/GetPinit";
import HowItWorks from "@/components/links/HowItWorks";
import { NOINDEX, pageLink, pick, schemeLink, tracking, type SearchParams } from "@/lib/linkPages";
import { smartBanner } from "@/lib/smartBanner";

// QR codes point here:
//   pinit.website/add?place=<Google place id>&name=<place name>&area=<city>[&src=…&campaign=…]
// Figma "Web / Mobile · Place page" (873:32111). The name and area come from the QR link
// itself (no Google call, no cost); the app looks the place up by its id, so what gets
// saved is always right. No name, no id, anything odd: the generic "Save this place".
// With Pinit installed, phones open the app instead of this page.

type Props = { searchParams: SearchParams };

function read(searchParams: SearchParams) {
  const place = pick(searchParams, "place", 300);
  const name = pick(searchParams, "name", 80);
  const area = pick(searchParams, "area", 60);
  const { src, campaign } = tracking(searchParams);
  return { place, name, area, src, campaign, link: pageLink("/add", { place, name, area, src, campaign }) };
}

export function generateMetadata({ searchParams }: Props): Metadata {
  const { name, link } = read(searchParams);
  const title = name ? `Save ${name} to Pinit` : "Save this place to Pinit";
  const description = "Pin it to your map, and it’s there the next time a friend asks where to go.";
  return {
    title,
    description,
    robots: NOINDEX,
    ...smartBanner(link),
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Figma "Map (Aura style)": a calm street map with the place pinned in the middle */
function PlaceMap({ name }: { name?: string }) {
  // Figma positions are from the left of a 390 frame; here they're from the centre (195)
  // so the map stays centred on wider screens.
  const at = (x: number) => `calc(50% + ${x - 195}px)`;
  const block = (x: number, y: number, w: number, h: number, colour = "#E5E9F0", r = 6) => (
    <div className="absolute" style={{ left: at(x), top: y, width: w, height: h, background: colour, borderRadius: r }} />
  );
  return (
    <div aria-hidden="true" className="relative -mb-7 h-[300px] w-full overflow-hidden bg-[#EEF1F6]">
      <div className="absolute h-[140px] w-[140%] -rotate-[5deg] bg-[#C9D6F5]" style={{ left: "-20%", top: 207 }} />
      {block(250, 30, 120, 70, "#DCE8E1", 14)}
      {block(20, 30, 96, 64)}
      {block(146, 30, 80, 64)}
      {block(20, 130, 96, 50)}
      {block(146, 130, 80, 50)}
      {block(250, 130, 120, 50)}
      <div className="absolute inset-x-0 top-[104px] h-[14px] border border-[#C6CEDC] bg-white" />
      <div className="absolute inset-x-0 top-[190px] h-[10px] border border-[#C6CEDC] bg-white" />
      <div className="absolute top-0 h-[300px] w-[14px] border border-[#C6CEDC] bg-white" style={{ left: at(124) }} />
      <div className="absolute top-0 h-[300px] w-[12px] border border-[#C6CEDC] bg-white" style={{ left: at(234) }} />
      <div
        className="absolute flex size-[60px] items-center justify-center rounded-[30px] border-4 border-white bg-aura-lilac shadow-[0_8px_18px_rgba(13,26,43,0.25)]"
        style={{ left: at(165), top: 82 }}
      >
        <img src="/aura/links/pin-mark.svg" alt="" width={20} height={28} className="-mr-0.5" />
      </div>
      {name && (
        <p
          className="absolute max-w-[150px] truncate rounded-full bg-white px-3 py-[7px] text-[13px] font-semibold shadow-[0_4px_12px_rgba(13,26,43,0.12)]"
          style={{ left: at(232), top: 98 }}
        >
          {name}
        </p>
      )}
    </div>
  );
}

export default function AddPage({ searchParams }: Props) {
  const { name, area, src, campaign, link } = read(searchParams);
  const place = name ?? "this place";

  return (
    <LinkShell>
      <PlaceMap name={name} />
      <div className="relative flex flex-col gap-5 rounded-t-[28px] bg-white px-5 pb-10 pt-7 shadow-[0_-8px_24px_rgba(13,26,43,0.08)]">
        <div className="flex flex-col gap-[6px]">
          <h1 className="font-display text-[40px] font-light leading-[1.15]">{name ?? "Save this place to Pinit"}</h1>
          {area && <p className="text-[15px] text-content-secondary">{area}</p>}
        </div>
        <div className="flex flex-col gap-[10px]">
          <GetAppButton label={name ? `Save ${name} to Pinit` : "Save it to Pinit"} link={link} />
          <p className="text-center text-[13px] leading-[1.45] text-content-secondary">
            Free on iPhone &amp; Android. After you install, we’ll bring you straight back to {place}.
          </p>
        </div>
        <GetPinit link={link} src={src} campaign={campaign} />
        <OpenInApp schemeUrl={schemeLink(link)} />
        <HowItWorks
          steps={[
            { title: "Get Pinit", body: "Free, takes 30 seconds" },
            { title: "Sign in with your email", body: "No password to remember" },
            { title: name ? `${name} is ready to save` : "Your place is ready to save", body: "Pick a category and you’re done" },
          ]}
        />
      </div>
    </LinkShell>
  );
}
