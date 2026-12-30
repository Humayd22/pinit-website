import { NextResponse, type NextRequest } from "next/server";

// pinit.website/download: the old "download Pinit" link (old QR codes point here).
// It now hands over to /get, which sends iPhone → App Store, Android → Google Play,
// and computers → the homepage download section. ?src= is kept, defaulting to "download".

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const src = request.nextUrl.searchParams.get("src");
  const target = new URL("/get", request.nextUrl.origin);
  target.searchParams.set("src", src && /^[a-zA-Z0-9_-]{1,64}$/.test(src) ? src : "download");
  const response = NextResponse.redirect(target, 307);
  response.headers.set("Cache-Control", "no-store, max-age=0");
  return response;
}
