import { Metadata } from 'next';
import AddView from './AddView';

// QR codes point here:
//   pinit.website/add?place=<Google place id>&name=<place name>&area=<city>[&src=…&campaign=…]
// `name` and `area` are only shown on this page (no Google call needed). The
// app looks the place up by its id, so what gets saved is always correct.
// With the app installed, phones open Pinit directly and skip this page.

type SearchParams = { [key: string]: string | string[] | undefined };

const pick = (params: SearchParams, key: string, max: number) => {
  const value = params[key];
  return typeof value === 'string' && value.trim() ? value.trim().slice(0, max) : undefined;
};

export function generateMetadata({ searchParams }: { searchParams: SearchParams }): Metadata {
  const name = pick(searchParams, 'name', 80);
  const title = name ? `Save ${name} | Pinit` : 'Save this place | Pinit';
  return { title, description: 'Save this place to your Pinit map.' };
}

export default function AddPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <AddView
      place={pick(searchParams, 'place', 300)}
      name={pick(searchParams, 'name', 80)}
      area={pick(searchParams, 'area', 60)}
      src={pick(searchParams, 'src', 100)}
      campaign={pick(searchParams, 'campaign', 100)}
    />
  );
}
