import { describe, expect, it } from "vitest";
import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  getStoreLinks,
  getPlayUrlForGet,
  isPinitLink,
  platformFromUserAgent,
} from "@/lib/storeLinks";

/**
 * What the app does on first launch (copied from deferredLinkService.ts):
 * Google Play hands the app the referrer value, decoded once. The app splits it
 * on "&", finds pinit_link and decodes that once more.
 */
function appReadsReferrer(playUrl: string): string | null {
  const referrer = new URL(playUrl).searchParams.get("referrer"); // Play decodes once
  if (!referrer) return null;
  for (const part of referrer.split("&")) {
    const [key, value] = part.split("=");
    if (key === "pinit_link" && value) {
      const link = decodeURIComponent(value);
      return isPinitLink(link) ? link : null;
    }
  }
  return null;
}

const SHARED = "https://pinit.website/location/3f2a9c1e-8b7d-4e21-9a55-0c1d2e3f4a5b?src=share";
const QR = "https://pinit.website/add?place=ChIJN1t_tDeuEmsRUsoyG83frY4&name=Caf%C3%A9 & Co&area=Dubai&src=qr&campaign=poster_jan";

describe("getStoreLinks with a pinit link", () => {
  it("puts the link in the Play referrer, double-encoded, and the app gets it back exactly", () => {
    const { android, ios } = getStoreLinks({ pinitLink: SHARED });
    // Readable example of what Play receives:
    // referrer (decoded once) = pinit_link=https%3A%2F%2Fpinit.website%2Flocation%2F3f2a…%3Fsrc%3Dshare&utm_source=website
    expect(new URL(android).searchParams.get("referrer")).toBe(
      "pinit_link=https%3A%2F%2Fpinit.website%2Flocation%2F3f2a9c1e-8b7d-4e21-9a55-0c1d2e3f4a5b%3Fsrc%3Dshare&utm_source=website"
    );
    expect(android.startsWith(`${PLAY_STORE_URL}&referrer=pinit_link%3Dhttps%253A%252F%252Fpinit.website`)).toBe(true);
    expect(appReadsReferrer(android)).toBe(SHARED);
    // iOS: plain App Store link (the link travels on the clipboard instead)
    expect(ios).toBe(APP_STORE_URL);
  });

  it("survives awkward characters (accents, spaces, &) in a QR link with src and campaign", () => {
    const { android } = getStoreLinks({ pinitLink: QR, src: "qr", campaign: "poster_jan" });
    expect(appReadsReferrer(android)).toBe(QR);
    expect(new URL(android).searchParams.get("referrer")).toContain("&utm_source=website&utm_campaign=poster_jan");
  });

  it("works for invite and profile links", () => {
    for (const link of ["https://pinit.website/invite/p93ud5mp", "https://www.pinit.website/u/abc123"]) {
      expect(appReadsReferrer(getStoreLinks({ pinitLink: link }).android)).toBe(link);
    }
  });
});

describe("getStoreLinks without a link (homepage)", () => {
  it("returns plain store URLs tagged with utm_source=website", () => {
    const { ios, android } = getStoreLinks();
    expect(ios).toBe(`${APP_STORE_URL}?utm_source=website`);
    expect(new URL(android).searchParams.get("referrer")).toBe("utm_source=website");
    expect(appReadsReferrer(android)).toBeNull();
  });

  it("adds src as the campaign", () => {
    const { ios, android } = getStoreLinks({ src: "home_hero" });
    expect(ios).toBe(`${APP_STORE_URL}?utm_source=website&utm_campaign=home_hero`);
    expect(new URL(android).searchParams.get("referrer")).toBe("utm_source=website&utm_campaign=home_hero");
  });
});

describe("isPinitLink matches the app", () => {
  it.each([
    ["https://pinit.website/location/abc-123", true],
    ["https://www.pinit.website/add?place=x", true],
    ["https://pinit.website/add", true],
    ["https://pinit.website/invite/p93ud5mp", true],
    ["https://pinit.website/u/abc", true],
    ["https://pinit.website/", false],
    ["https://pinit.website/get", false],
    ["http://pinit.website/location/abc", false],
    ["https://evil.com/location/abc", false],
  ])("%s → %s", (link, ok) => expect(isPinitLink(link)).toBe(ok));
});

describe("platformFromUserAgent", () => {
  it("spots phones", () => {
    expect(platformFromUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)")).toBe("ios");
    expect(platformFromUserAgent("Mozilla/5.0 (Linux; Android 14; SM-S918B)")).toBe("android");
    expect(platformFromUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)")).toBe("other");
    expect(platformFromUserAgent("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)", 5)).toBe("ios");
  });
});

describe("getPlayUrlForGet", () => {
  it("tags the install with src (default get)", () => {
    expect(new URL(getPlayUrlForGet()).searchParams.get("referrer")).toBe("utm_source=get");
    expect(new URL(getPlayUrlForGet("web_qr")).searchParams.get("referrer")).toBe("utm_source=web_qr");
  });
});
