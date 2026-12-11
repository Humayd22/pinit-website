import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import InviteView from '@/components/InviteView';
import { getInviteOwner } from '@/lib/invite';

// pinit.website/invite/<code> — an invite link: "Sara invited you to Pinit".
// With Pinit installed, the phone opens the app instead of this page.

export async function generateMetadata({ params }: { params: { code: string } }): Promise<Metadata> {
  const owner = await getInviteOwner(params.code);
  const who = owner?.name ?? 'A friend';
  const title = `${who} invited you to Pinit`;
  const description = 'Save the places you love, and see the ones your friends recommend.';
  return {
    title,
    description,
    openGraph: { title, description, type: 'website' },
  };
}

export default async function Page({ params }: { params: { code: string } }) {
  const owner = await getInviteOwner(params.code);
  if (!owner) notFound();
  return <InviteView kind="invite" code={params.code.toLowerCase()} name={owner.name} photo={owner.photo} />;
}
