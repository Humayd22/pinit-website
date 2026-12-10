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

export const APP_STORE_URL = 'https://apps.apple.com/us/app/pin-t/id6772275587';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.pinit.mobile';

/** Must match REFERRER_PARAM in the app's deferredLinkService.ts */
const REFERRER_PARAM = 'pinit_link';

const isAndroid = () => /Android/i.test(navigator.userAgent);
const isIos = () =>
  /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
  // iPadOS reports itself as a Mac
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

/** Always the canonical https://pinit.website/... form the app accepts */
export const canonicalLink = (pathAndQuery: string) =>
  `https://pinit.website${pathAndQuery.startsWith('/') ? '' : '/'}${pathAndQuery}`;

/** Play Store link that carries `link` through the install */
export const playStoreUrlFor = (link: string) =>
  `${PLAY_STORE_URL}&referrer=${encodeURIComponent(`${REFERRER_PARAM}=${encodeURIComponent(link)}`)}`;

const copyLinkForApp = async (link: string) => {
  try {
    // As a URL (what the app looks for) and as plain text
    if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/uri-list': new Blob([link], { type: 'text/uri-list' }),
          'text/plain': new Blob([link], { type: 'text/plain' }),
        }),
      ]);
      return;
    }
  } catch {
    // Some browsers don't accept text/uri-list — fall back to plain text
  }
  try {
    await navigator.clipboard?.writeText(link);
  } catch {
    // Clipboard blocked: they'll still get the app, just not this place
  }
};

/**
 * Send the visitor to the right store, remembering `link` for the app.
 * Call it from a tap/click handler (browsers only allow clipboard writes then).
 */
export const getAppRememberingLink = async (link: string) => {
  if (isAndroid()) {
    window.location.href = playStoreUrlFor(link);
    return;
  }
  if (isIos()) await copyLinkForApp(link);
  window.location.href = APP_STORE_URL;
};

/** Try to open the installed app via its URL scheme (pinit://...). */
export const tryOpenApp = (schemeUrl: string) => {
  window.location.href = schemeUrl;
};
