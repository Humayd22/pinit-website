// One place that builds every "get the app" link on the site.
//
// The app (another repo) depends on this exact shape — see the contract in the
// Phase 1 prompt and deferredLinkService.ts in the app:
//   - Android: the Play Store "install referrer" carries `pinit_link=<link>`.
//     The app splits the referrer on "&" and URL-decodes `pinit_link`, so extra
//     utm_* tags next to it are fine.
//   - iOS: Apple has no referrer. The page copies the link to the clipboard on tap
//     (see appHandoff.ts) and the App Store URL itself stays plain.

export const APP_STORE_ID = "6772275587";
export const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`;
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.pinit.mobile";

/** Must match REFERRER_PARAM in the app's deferredLinkService.ts */
export const REFERRER_PARAM = "pinit_link";

/** The app's own check (isPinitLink in deferredLinkService.ts). Kept identical. */
export const PINIT_LINK_PATTERN =
  /^https:\/\/(www\.)?pinit\.website\/(location\/[a-zA-Z0-9-]+|add|invite\/[a-zA-Z0-9]+|u\/[a-zA-Z0-9]+)(\/?\?.*|\/?)$/;

export const isPinitLink = (value: string | null | undefined): value is string =>
  !!value && PINIT_LINK_PATTERN.test(value.trim());

export interface StoreLinkOptions {
  /** The pinit link this page stands for (absolute https URL), if any */
  pinitLink?: string;
  /** Where the tap came from, e.g. "home_hero", "web_qr" */
  src?: string;
  campaign?: string;
}

export interface StoreLinks {
  ios: string;
  android: string;
}

/**
 * App Store and Google Play URLs for a "get the app" tap.
 *
 * Android referrer (before Play decodes it once):
 *   pinit_link=<encoded link>&utm_source=website&utm_campaign=<campaign or src>
 * The whole referrer value is URL-encoded again inside the Play URL, so the link
 * ends up double-encoded. That's what the app expects.
 */
export function getStoreLinks({ pinitLink, src, campaign }: StoreLinkOptions = {}): StoreLinks {
  // Each value is encoded with encodeURIComponent (the app decodes it the same way).
  const parts: string[] = [];
  if (pinitLink) parts.push(`${REFERRER_PARAM}=${encodeURIComponent(pinitLink)}`);
  parts.push("utm_source=website");
  const utmCampaign = campaign || src;
  if (utmCampaign) parts.push(`utm_campaign=${encodeURIComponent(utmCampaign)}`);

  const ios = pinitLink ? APP_STORE_URL : `${APP_STORE_URL}?utm_source=website${src ? `&utm_campaign=${encodeURIComponent(src)}` : ""}`;
  const android = `${PLAY_STORE_URL}&referrer=${encodeURIComponent(parts.join("&"))}`;
  return { ios, android };
}

/** Play Store URL for the server-side /get link (utm_source from ?src, default "get") */
export function getPlayUrlForGet(src?: string): string {
  return `${PLAY_STORE_URL}&referrer=${encodeURIComponent(`utm_source=${encodeURIComponent(src || "get")}`)}`;
}

/** Rough platform from a user agent string (server or browser) */
export function platformFromUserAgent(ua: string, maxTouchPoints = 0): "ios" | "android" | "other" {
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  // iPadOS Safari reports itself as a Mac; only the browser can tell (touch points)
  if (/Macintosh/i.test(ua) && maxTouchPoints > 1) return "ios";
  return "other";
}
