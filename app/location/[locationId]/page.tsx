import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import LinkShell from "@/components/links/LinkShell";
import { GetAppButton, OpenInApp } from "@/components/links/LinkActions";
import GetPinit from "@/components/links/GetPinit";
import { getSharedPlace } from "@/lib/sharedPlace";
import { NOINDEX, initialOf, pageLink, schemeLink, tracking, type SearchParams } from "@/lib/linkPages";
import { smartBanner } from "@/lib/smartBanner";

// pinit.website/location/<id>: a place someone shared from the app.
// Figma "Web / Mobile · Shared place /location/<id>" (873:32175).
// With Pinit installed, phones open the app instead of this page.

type Props = { params: { locationId: string }; searchParams: SearchParams };

const linkFor = ({ params, searchParams }: Props) => pageLink(`/location/${params.locationId}`, tracking(searchParams));

export async function generateMetadata(props: Props): Promise<Metadata> {
  const place = await getSharedPlace(props.params.locationId);
  if (!place) return { title: "Link not found | Pinit", robots: NOINDEX };
  const title = `${place.name} · shared on Pinit`;
  const description = place.sharer
    ? `${place.sharer} thinks you’ll love ${place.name}. Save it to your Pinit map.`
    : `Someone thinks you’ll love ${place.name}. Save it to your Pinit map.`;
  return {
    title,
    description,
    robots: NOINDEX,
    ...smartBanner(linkFor(props)),
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SharedPlacePage(props: Props) {
  const place = await getSharedPlace(props.params.locationId);
  if (!place) notFound();
  const link = linkFor(props);
  const { src, campaign } = tracking(props.searchParams);
  const who = place.sharer ?? "Someone";

  return (
    <LinkShell>
      {/* Intro */}
      <div className="flex flex-col gap-2 px-5 pb-5 pt-4">
        <div className="flex size-11 items-center justify-center rounded-[22px] bg-aura-tint-lilac font-display text-[20px] font-light" aria-hidden="true">
          {initialOf(place.sharer) || "P"}
        </div>
        <h1 className="font-display text-[30px] font-light leading-[1.15]">{who} thinks you’ll love this place.</h1>
      </div>

      {/* Place card */}
      <div className="px-5">
        <div className="w-full overflow-hidden rounded-card-lg border border-aura-border bg-white">
          {place.photo && (
            // Resized and converted by Next.js for its 350-wide slot (photos are on our Supabase storage)
            <div className="relative h-[180px] w-full">
              <Image src={place.photo} alt={`A photo of ${place.name}`} fill sizes="(max-width: 480px) 100vw, 440px" className="object-cover" priority />
            </div>
          )}
          <div className="flex flex-col gap-[6px] px-[18px] pb-5 pt-[18px]">
            <p className="font-display text-[26px] font-light">{place.name}</p>
            {place.meta && <p className="text-[14px] text-content-secondary">{place.meta}</p>}
            {place.note && (
              <div className="mt-1 flex flex-col gap-1 rounded-[14px] bg-aura-surface-secondary px-[14px] py-3">
                <p className="text-[12px] font-semibold text-content-secondary">{place.sharer ? `${place.sharer}’s note` : "Their note"}</p>
                <p className="whitespace-pre-line font-display text-[16px] font-light italic leading-[1.35]">“{place.note}”</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Get the app, then land back on this place */}
      <div className="flex flex-col gap-3 px-5 pb-2 pt-6">
        <GetAppButton label="Save to my Pinit" link={link} />
        <p className="text-center text-[13px] text-content-secondary">You’ll land right back on {place.name} after you install.</p>
        <GetPinit link={link} src={src} campaign={campaign} />
        <div className="pt-2">
          <OpenInApp schemeUrl={schemeLink(link)} />
        </div>
      </div>
    </LinkShell>
  );
}
