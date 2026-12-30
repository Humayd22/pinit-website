import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { GET } from "@/app/get/route";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/storeLinks";

const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148";
const ANDROID = "Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36";
const MAC = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36";

const hit = (ua: string, query = "") =>
  GET(new NextRequest(`https://pinit.website/get${query}`, { headers: { "user-agent": ua } }));

describe("/get", () => {
  it("iPhone → App Store, src kept", () => {
    const r = hit(IPHONE, "?src=web_qr");
    expect(r.status).toBe(302);
    expect(r.headers.get("location")).toBe(`${APP_STORE_URL}?utm_source=web_qr`);
  });

  it("Android → Google Play, src in the referrer", () => {
    const r = hit(ANDROID, "?src=nav");
    expect(r.status).toBe(302);
    const location = r.headers.get("location")!;
    expect(location.startsWith(PLAY_STORE_URL)).toBe(true);
    expect(new URL(location).searchParams.get("referrer")).toBe("utm_source=nav");
  });

  it("Android without src → utm_source=get", () => {
    expect(new URL(hit(ANDROID).headers.get("location")!).searchParams.get("referrer")).toBe("utm_source=get");
  });

  it("Mac → homepage download section, src kept", () => {
    expect(hit(MAC, "?src=web_qr").headers.get("location")).toBe("https://pinit.website/?src=web_qr#download");
    expect(hit(MAC).headers.get("location")).toBe("https://pinit.website/#download");
    expect(hit("").headers.get("location")).toBe("https://pinit.website/#download");
  });

  it("is never cached per phone", () => {
    const r = hit(ANDROID);
    expect(r.headers.get("cache-control")).toContain("no-store");
    expect(r.headers.get("vary")).toBe("User-Agent");
  });

  it("ignores junk in src", () => {
    expect(hit(IPHONE, "?src=%3Cscript%3E").headers.get("location")).toBe(`${APP_STORE_URL}?utm_source=get`);
  });
});
