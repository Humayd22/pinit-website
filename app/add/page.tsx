import { Metadata } from 'next';
import AddView from './AddView';

export const metadata: Metadata = {
  title: 'Save this place | Pinit',
  description: 'Save this place to your Pinit map.',
};

// QR codes point here: pinit.website/add?place=<Google place id>[&src=…&campaign=…]
// With the app installed, iOS/Android open the app directly and this page is
// never shown. Without it, this page sends them to the store and remembers the
// link, so the app opens on the pre-filled Add screen after install.
export default function AddPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const pick = (k: string) => (typeof searchParams[k] === 'string' ? (searchParams[k] as string) : undefined);
  return <AddView place={pick('place')} src={pick('src')} campaign={pick('campaign')} />;
}
