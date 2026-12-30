import { OG_SIZE, linkPreviewImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Save this place to Pinit";

// One preview for every QR link: file-based images can't read ?name=, and the
// place name on the page comes from the link anyway.
export default async function Image() {
  return linkPreviewImage({ kicker: "Free on iPhone & Android", title: "Save this place to Pinit" });
}
