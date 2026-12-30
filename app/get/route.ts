import { NextResponse, type NextRequest } from "next/server";
import { APP_STORE_URL, getPlayUrlForGet, platformFromUserAgent } from "@/lib/storeLinks";

// pinit.website/get — the one link for "download Pinit" (the desktop QR points here).
//   iPhone/iPad → App Store · Android → Google Play · anything else → homepage download section
// ?src= is kept so we can tell where people came from (default "get").
// The answer depends on the phone, so it must never be cached: no-store, plus
// Vary: User-Agent in case anything in between caches anyway.

export const dynamic = "force-dynamic";

const cleanSrc = (value: string | null) =>
  value && /^[a-zA-Z0-9_-]{1,64}$/.test(value) ? value : undefined;

export function GET(request: NextRequest) {
  const ua = request.headers.get("user-agent") ?? "";
  const src = cleanSrc(request.nextUrl.searchParams.get("src"));
  const platform = platformFromUserAgent(ua);

  let target: string;
  if (platform === "ios") {
    target = `${APP_STORE_URL}?utm_source=${encodeURIComponent(src ?? "get")}`;
  } else if (platform === "android") {
    target = getPlayUrlForGet(src);
  } else {
    const home = new URL("/", request.nextUrl.origin);
    if (src) home.searchParams.set("src", src);
    home.hash = "download";
    target = home.toString();
  }

  const response = NextResponse.redirect(target, 302);
  response.headers.set("Cache-Control", "no-store, max-age=0");
  response.headers.set("Vary", "User-Agent");
  return response;
}
