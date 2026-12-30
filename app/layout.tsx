import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { fraunces, urbanist } from "./fonts";
import { smartBanner } from "@/lib/smartBanner";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport = {
  colorScheme: "light",
  themeColor: "#F8F9FB",
};

export const metadata: Metadata = {
  // Makes sharing-preview image URLs absolute (link pages, Phase 4)
  metadataBase: new URL("https://pinit.website"),
  // iOS Safari: "Open in Pinit / Get" banner on every page
  ...smartBanner(),
  title: "Pinit · Save & share places",
  description:
    "Pin the places you love and the ones you’re dying to try, and see where your friends have been. Free on iPhone and Android.",
  openGraph: {
    title: "Pinit · Save & share places",
    description: "Be the friend with the good spots. Free on iPhone and Android.",
    type: "website",
    siteName: "Pinit",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pinit · Save & share places",
    description: "Be the friend with the good spots. Free on iPhone and Android.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${fraunces.variable} ${urbanist.variable}`}
      style={{ colorScheme: "light" }}
      // The script below adds the `js` class before React loads, so React must not complain about it
      suppressHydrationWarning
    >
      <head>
        {/* Motion: enable the hidden start states only when JavaScript runs. If the page's
            scripts haven't started within 4 s (blocked, failed), show everything. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__pinitMotion)document.documentElement.classList.remove('js')},4000);",
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
