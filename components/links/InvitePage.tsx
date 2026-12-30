/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import LinkShell, { TopBar } from "@/components/links/LinkShell";
import { GetAppButton, OpenInApp } from "@/components/links/LinkActions";
import GetPinit from "@/components/links/GetPinit";
import HowItWorks from "@/components/links/HowItWorks";
import LogoMark from "@/components/aura/LogoMark";
import { NOINDEX, initialOf, pageLink, schemeLink, tracking, type SearchParams } from "@/lib/linkPages";
import { smartBanner } from "@/lib/smartBanner";

// pinit.website/invite/<code> ("Sara invited you to Pinit") and /u/<code> ("Sara is on Pinit").
// Figma "Web / Mobile · Invite /invite/<code>" (873:32210). Only the person's first name
// is shown (from the get_invite database function); after install the app asks
// "Add Sara as a friend?".
// Copy note: Figma says "where she's been"; we don't know anyone's pronouns, so it says "they".

export type InviteKind = "invite" | "u";

export const inviteLink = (kind: InviteKind, code: string, searchParams: SearchParams) =>
  pageLink(`/${kind}/${code.toLowerCase()}`, tracking(searchParams));

export function inviteMetadata(kind: InviteKind, name: string | null, link: string): Metadata {
  const who = name ?? "A friend";
  const title = kind === "invite" ? `${who} invited you to Pinit` : `${who} is on Pinit`;
  const description = "Swap places with friends: where they’ve been, and where they want to go next.";
  return {
    title,
    description,
    robots: NOINDEX,
    ...smartBanner(link),
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function InvitePage({ kind, name, link, searchParams }: { kind: InviteKind; name: string | null; link: string; searchParams: SearchParams }) {
  const { src, campaign } = tracking(searchParams);
  const who = name ?? "your friend";
  const Who = name ?? "A friend";
  const heading = kind === "invite" ? `${Who} invited you to Pinit.` : `${Who} is on Pinit.`;
  const button = kind === "invite" ? (name ? `Accept ${name}’s invite` : "Accept the invite") : `Add ${name ?? "them"} on Pinit`;

  return (
    <LinkShell topBar={false}>
      {/* Hero with the two soft glows */}
      <div className="relative overflow-hidden pb-9">
        <img src="/aura/links/invite-glow-1.svg" alt="" aria-hidden="true" width={500} height={440} className="pointer-events-none absolute left-[-150px] top-[-130px] max-w-none" />
        <img src="/aura/links/invite-glow-2.svg" alt="" aria-hidden="true" width={480} height={420} className="pointer-events-none absolute left-[70px] top-[-50px] max-w-none" />
        <div className="relative">
          <TopBar />
          <div className="px-5 pt-[90px]">
            <div className="flex size-[72px] items-center justify-center rounded-[36px] bg-white font-display text-[32px] font-light" aria-hidden="true">
              {initialOf(name) || <LogoMark height={30} />}
            </div>
            <h1 className="mt-5 font-display text-[36px] font-light leading-[1.1]">{heading}</h1>
            <p className="mt-[14px] text-[15px] leading-[1.5] text-content-secondary">
              Swap places with {who}: where they’ve been, where they want to go, and the spots they can’t stop talking about.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 px-5 pb-6 pt-2">
        <GetAppButton label={button} link={link} />
        <p className="text-center text-[13px] text-content-secondary">
          {kind === "invite" ? "Get Pinit free. You’ll be friends as soon as you sign in." : `Get Pinit free, then add ${who} as a friend.`}
        </p>
        <GetPinit link={link} src={src} campaign={campaign} />
        <div className="pt-1">
          <OpenInApp schemeUrl={schemeLink(link)} />
        </div>
      </div>

      <div className="px-5 pt-2">
        <HowItWorks
          steps={[
            { title: "Get Pinit", body: "Free on iPhone & Android" },
            { title: "Sign in with your email", body: "No password" },
            { title: name ? `You and ${name} are friends` : "You’re friends", body: "See each other’s places" },
          ]}
        />
      </div>
    </LinkShell>
  );
}
