import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import ScrollIndicator from "@/components/ScrollIndicator";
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
  // iOS Safari: "Open in Pinit / Get" banner on every page
  ...smartBanner(),
  title: "Pinit — Never lose a great spot again",
  description:
    "Pinit is the home for every place you love — saved, organised by category, and ready the moment someone asks for a recommendation. Free on iOS and Android.",
  openGraph: {
    title: "Pinit — Never lose a great spot again",
    description:
      "Save the places you love, organised by category. Free on iOS and Android.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${fraunces.variable} ${urbanist.variable}`} style={{ colorScheme: "light" }}>
      <body>
        <ScrollIndicator />
        {children}
      </body>
    </html>
  );
}
