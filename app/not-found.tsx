/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import LinkShell from "@/components/links/LinkShell";
import GetPinit from "@/components/links/GetPinit";
import { NOINDEX } from "@/lib/linkPages";

// Any unknown place, invite or profile link, and any other unknown address.
// Next.js sends this with a 404 status. Figma "Code paused or not found" (873:32258),
// with copy for a link rather than a poster.

export const metadata: Metadata = { title: "Link not found | Pinit", robots: NOINDEX };

export default function NotFound() {
  return (
    <LinkShell>
      <div className="flex flex-col gap-[14px] px-5 pb-7 pt-[60px]">
        <div className="flex size-16 items-center justify-center rounded-[20px] bg-aura-tint-lilac">
          <img src="/aura/links/map-pin.svg" alt="" aria-hidden="true" width={28} height={28} />
        </div>
        <h1 className="font-display text-[34px] font-light leading-[1.12]">This link has gone quiet.</h1>
        <p className="text-[15px] leading-[1.5] text-content-secondary">
          The place or invite may have been removed, or it isn’t shared anymore. You can still find every place you love on Pinit.
        </p>
      </div>
      <div className="flex flex-col gap-3 px-5 pb-6 pt-3">
        <a
          href="/get?src=link_not_found"
          className="flex h-11 w-full items-center justify-center rounded-[22px] bg-aura-brand px-5 text-[14px] leading-5 text-content-inverse transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-bubble"
        >
          Get Pinit free
        </a>
        <GetPinit />
      </div>
    </LinkShell>
  );
}
