"use client";

import { useEffect } from "react";
import { getAppRememberingLink, tryOpenApp } from "@/lib/appHandoff";

/**
 * The big "Save to my Pinit" / "Accept Sara's invite" button. On a phone it goes to
 * the right store and remembers this page's link, so the app opens it after install
 * (iOS: copied to the clipboard; Android: carried in the install referrer).
 */
export function GetAppButton({ label, link }: { label: string; link: string }) {
  return (
    <button
      type="button"
      onClick={() => getAppRememberingLink(link)}
      className="flex h-11 w-full items-center justify-center rounded-[22px] bg-aura-brand px-5 text-[14px] leading-5 text-content-inverse transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-bubble"
    >
      {label}
    </button>
  );
}

/**
 * "Already have Pinit? Open in the app" for when the link was opened somewhere
 * universal links don't fire (Instagram, TikTok and other in-app browsers).
 * On phones it also tries the app once, straight away, like the old pages did.
 */
export function OpenInApp({ schemeUrl }: { schemeUrl: string }) {
  useEffect(() => {
    if (!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) return;
    const key = `pinit_open_tried_${schemeUrl}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      return; // storage blocked: don't risk a loop, the link below still works
    }
    tryOpenApp(schemeUrl);
  }, [schemeUrl]);

  return (
    <p className="text-center text-[13px] text-content-secondary">
      Already have Pinit?{" "}
      <a href={schemeUrl} className="font-semibold text-content-primary underline-offset-2 hover:underline">
        Open in the app
      </a>
    </p>
  );
}
