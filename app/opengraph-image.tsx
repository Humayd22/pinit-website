import { OG_SIZE, linkPreviewImage } from "@/lib/og";

// Sharing preview for the homepage (and any page without its own): the hero line.
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Pinit: be the friend with the good spots";

export default async function Image() {
  return linkPreviewImage({ kicker: "Save & share places · Free on iPhone & Android", title: "Be the friend with the good spots." });
}
