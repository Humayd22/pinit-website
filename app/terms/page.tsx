import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { TERMS } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms and conditions · Pinit",
  description: "The terms for using Pinit.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <LegalPage title="Terms and conditions" blocks={TERMS} other={{ href: "/privacy", label: "privacy policy" }} />;
}
