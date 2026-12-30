import { ImageResponse } from "next/og";

// Sharing previews for the link pages (WhatsApp, iMessage, LinkedIn…): 1200 × 630,
// the Aura lilac → blue gradient, the logo, a small line and the main line in Fraunces.

export const OG_SIZE = { width: 1200, height: 630 };

const LOGO_PATH =
  "M0 4.71429C0 1.71429 2.57143 0 6.85714 0C14.1429 0 18.8571 3.85714 18.8571 9.85714C18.8571 15.8571 14.1429 19.2857 8.14286 19.2857H6.42857V24.8571C6.42857 27.4286 4.71429 28.7143 3 28.7143C1.07143 28.7143 0 27.4286 0 25.2857V4.71429ZM8.78571 5.57143C6 5.57143 6 13.2857 8.78571 13.2857C11.5714 13.2857 11.7857 5.57143 8.78571 5.57143Z";
const LOGO = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="21.4286" height="30" viewBox="0 0 21.4286 30"><path d="${LOGO_PATH}" fill-rule="evenodd" fill="#0E1A2B"/></svg>`
)}`;

/**
 * A Google font as TTF, only the letters we need. If Google can't be reached the
 * image still renders with the built-in font, so a preview never fails.
 */
async function googleFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&text=${encodeURIComponent(text)}`,
      { next: { revalidate: 60 * 60 * 24 * 7 } }
    ).then((r) => r.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}

export async function linkPreviewImage({ kicker, title }: { kicker: string; title: string }) {
  const t = title.length > 60 ? `${title.slice(0, 57)}…` : title;
  const [fraunces, urbanist] = await Promise.all([
    googleFont("Fraunces", 300, t + "Pinit"),
    googleFont("Urbanist", 600, kicker),
  ]);
  const fonts = [
    ...(fraunces ? [{ name: "Fraunces", data: fraunces, weight: 300 as const, style: "normal" as const }] : []),
    ...(urbanist ? [{ name: "Urbanist", data: urbanist, weight: 600 as const, style: "normal" as const }] : []),
  ];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(120deg, #E4DCFF 0%, #ECE6FF 45%, #C7D5FF 100%)",
          color: "#0E1A2B",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={LOGO} width={43} height={60} alt="" />
          <span style={{ fontFamily: "Fraunces", fontSize: 46, fontWeight: 300 }}>Pinit</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span style={{ fontFamily: "Urbanist", fontSize: 30, fontWeight: 600, color: "#5B6478" }}>{kicker}</span>
          <span style={{ fontFamily: "Fraunces", fontSize: t.length > 28 ? 76 : 104, fontWeight: 300, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
            {t}
          </span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts }
  );
}
