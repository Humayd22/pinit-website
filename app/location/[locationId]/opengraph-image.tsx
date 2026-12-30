import { getSharedPlace } from "@/lib/sharedPlace";
import { OG_SIZE, linkPreviewImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "A place shared on Pinit";

export default async function Image({ params }: { params: { locationId: string } }) {
  const place = await getSharedPlace(params.locationId);
  return linkPreviewImage({
    kicker: place ? `${place.sharer ?? "A friend"} shared a place on Pinit` : "Pinit",
    title: place?.name ?? "Pin the places you love",
  });
}
