import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InvitePage, { inviteLink, inviteMetadata } from "@/components/links/InvitePage";
import { getInviteOwner } from "@/lib/invite";
import { NOINDEX, type SearchParams } from "@/lib/linkPages";

// pinit.website/invite/<code>. With Pinit installed, the phone opens the app instead of this page.

type Props = { params: { code: string }; searchParams: SearchParams };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const owner = await getInviteOwner(params.code);
  if (!owner) return { title: "Link not found | Pinit", robots: NOINDEX };
  return inviteMetadata("invite", owner.name, inviteLink("invite", params.code, searchParams));
}

export default async function Page({ params, searchParams }: Props) {
  const owner = await getInviteOwner(params.code);
  if (!owner) notFound();
  return <InvitePage kind="invite" name={owner.name} link={inviteLink("invite", params.code, searchParams)} searchParams={searchParams} />;
}
