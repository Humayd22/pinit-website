// "Get Pinit" with the link remembered across the install.
//
// When someone without the app taps a shared place or scans a QR code, we want
// Pinit to open on that place after they install it (a "deferred deep link").
//   - Android: the link rides along in the Play Store "install referrer";
//     the app reads it back on first launch. Exact and invisible.
//   - iOS: Apple has no equivalent, so we copy the link to the clipboard right
//     before going to the App Store. On first launch the app checks for it
//     (iOS asks the user once whether Pinit may paste).
// No third-party service is involved and nothing is stored on our servers.
// The URLs themselves are built in storeLinks.ts.

import { APP_STORE_URL, PLAY_STORE_URL, getStoreLinks, platformFromUserAgent } from "./storeLinks";

export { APP_STORE_URL, PLAY_STORE_URL };

const platform = () =>
  platformFromUserAgent(navigator.userAgent, (navigator as Navigator & { maxTouchPoints?: number }).maxTouchPoints ?? 0);

/** Always the canonical https://pinit.website/... form the app accepts */
export const canonicalLink = (pathAndQuery: string) =>
  `https://pinit.website${pathAndQuery.startsWith("/") ? "" : "/"}${pathAndQuery}`;

/** Play Store link that carries `link` through the install */
export const playStoreUrlFor = (link: string) => getStoreLinks({ pinitLink: link }).android;

/** Last resort for older iOS Safari: select a hidden textarea and copy */
const copyWithTextarea = (text: string) => {
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.top = "-1000px";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    el.setSelectionRange(0, text.length);
    document.execCommand("copy");
    document.body.removeChild(el);
  } catch {
    // Clipboard blocked: they'll still get the app, just not this place
  }
};

/**
 * Copy the link so the app can find it after install. Marked as a URL first
 * (the app asks iOS "is there a URL on the clipboard?"), then plain text, then
 * the old textarea trick. Never throws.
 */
export const copyLinkForApp = async (link: string) => {
  try {
    if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
      await navigator.clipboard.write([
        new ClipboardItem({
          "text/uri-list": new Blob([link], { type: "text/uri-list" }),
          "text/plain": new Blob([link], { type: "text/plain" }),
        }),
      ]);
      return;
    }
  } catch {
    // Some browsers don't accept text/uri-list — fall back to plain text
  }
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(link);
      return;
    }
  } catch {
    // fall through
  }
  copyWithTextarea(link);
};

/**
 * Send the visitor to the right store, remembering `link` for the app.
 * Call it from a tap/click handler (browsers only allow clipboard writes then).
 */
export const getAppRememberingLink = async (link: string) => {
  const { ios, android } = getStoreLinks({ pinitLink: link });
  const p = platform();
  if (p === "android") {
    window.location.href = android;
    return;
  }
  if (p === "ios") await copyLinkForApp(link);
  window.location.href = ios;
};

/** Try to open the installed app via its URL scheme (pinit://...). */
export const tryOpenApp = (schemeUrl: string) => {
  window.location.href = schemeUrl;
};
