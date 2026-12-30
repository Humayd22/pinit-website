"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { getStoreLinks, platformFromUserAgent } from "@/lib/storeLinks";
import { copyLinkForApp } from "@/lib/appHandoff";

// App Store and Google Play badges (Figma "Badge / App Store", "Badge / Google Play").
//  - With `pinitLink` (a shared place, invite…): App Store taps copy the link first so
//    the app can open it after install; Google Play carries it in the install referrer.
//  - Without it (homepage): plain store links, tagged with utm_source=website and `src`.
//  - On a phone, the visitor's own store comes first. Desktop shows both in order.

interface StoreButtonsProps {
  pinitLink?: string;
  src?: string;
  campaign?: string;
  className?: string;
}

function Badge({ href, icon, iconSize, iconTop, small, big, label, onClick }: {
  href: string;
  icon: string;
  iconSize: number;
  iconTop: number;
  small: string;
  big: string;
  label: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={label}
      // Figma badge is 180 × 52. Smaller sizes (mobile) scale the whole badge with
      // --badge-s (set it on the StoreButtons className, e.g. [--badge-s:0.95]).
      className="relative block h-[calc(52px*var(--badge-s,1))] w-[calc(180px*var(--badge-s,1))] shrink-0 overflow-hidden rounded-[calc(14.56px*var(--badge-s,1))] bg-aura-brand font-body text-content-inverse transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-bubble"
    >
      <span className="absolute left-0 top-0 block h-[52px] w-[180px] origin-top-left [transform:scale(var(--badge-s,1))]">
        <img src={icon} alt="" width={iconSize} height={iconSize} className="absolute left-4" style={{ top: iconTop }} />
        <span aria-hidden="true" className="absolute left-[50px] top-[9.36px] whitespace-nowrap text-[10px] leading-[12px]">{small}</span>
        <span aria-hidden="true" className="absolute left-[50px] top-[19.76px] whitespace-nowrap text-[18px] font-semibold leading-[22px]">{big}</span>
      </span>
    </a>
  );
}

export default function StoreButtons({ pinitLink, src, campaign, className = "" }: StoreButtonsProps) {
  const { ios, android } = getStoreLinks({ pinitLink, src, campaign });
  const [androidFirst, setAndroidFirst] = useState(false);

  useEffect(() => {
    setAndroidFirst(platformFromUserAgent(navigator.userAgent) === "android");
  }, []);

  // Copy inside the tap (browsers only allow clipboard writes then), then go.
  // If copying fails, still go to the store, with no error.
  const onAppStore = pinitLink
    ? async (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        await copyLinkForApp(pinitLink);
        window.location.href = ios;
      }
    : undefined;

  const apple = (
    <Badge key="ios" href={ios} onClick={onAppStore} icon="/aura/icon-apple.svg" iconSize={24} iconTop={13} small="Download on the" big="App Store" label="Download on the App Store" />
  );
  const google = (
    <Badge key="android" href={android} icon="/aura/icon-google-play.svg" iconSize={22} iconTop={15} small="Get it on" big="Google Play" label="Get it on Google Play" />
  );

  return <div className={`flex flex-wrap gap-[var(--badge-gap,12px)] ${className}`}>{androidFirst ? [google, apple] : [apple, google]}</div>;
}
