import { getInviteOwner } from "@/lib/invite";
import { OG_SIZE, linkPreviewImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Join your friend on Pinit";

export default async function Image({ params }: { params: { code: string } }) {
  const owner = await getInviteOwner(params.code);
  const who = owner?.name ?? "A friend";
  return linkPreviewImage({ kicker: "Pin the places you love", title: `${who} invited you to Pinit` });
}
