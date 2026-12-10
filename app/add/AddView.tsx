'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import QRCode from 'react-qr-code';
import { Buenard, Urbanist } from 'next/font/google';
import { canonicalLink, getAppRememberingLink, tryOpenApp } from '@/lib/appHandoff';

// Same type as the app: Buenard for headings, Urbanist for everything else
const buenard = Buenard({ subsets: ['latin'], weight: '400', display: 'swap' });
const urbanist = Urbanist({ subsets: ['latin'], weight: ['400', '500', '600'], display: 'swap' });

const NAVY = '#13224D';
const TEXT = '#0E1A2B';
const MUTED = '#637185';

interface AddViewProps {
  place?: string;
  name?: string;
  area?: string;
  src?: string;
  campaign?: string;
}

/** The app's map illustration (MapIllustration.tsx) with the place pinned on it */
function PinnedMap({ name }: { name?: string }) {
  return (
    <div className="relative h-[200px] w-full overflow-hidden rounded-[20px]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect x="0" y="0" width="360" height="200" fill="#EEF1F7" />
        <rect x="18" y="14" width="96" height="58" rx="10" fill="#E4E9F2" />
        <rect x="250" y="122" width="92" height="64" rx="10" fill="#E4E9F2" />
        <rect x="146" y="140" width="70" height="46" rx="10" fill="#E4E9F2" />
        <path d="M232 10 h96 a14 14 0 0 1 14 14 v58 a14 14 0 0 1 -14 14 h-62 c-22 0 -34 -14 -34 -34 z" fill="#E1ECE3" />
        <path d="M-10 104 C 80 96, 140 118, 220 104 S 330 84, 380 92" stroke="#FFFFFF" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M132 -10 C 126 60, 150 120, 128 210" stroke="#FFFFFF" strokeWidth="10" fill="none" strokeLinecap="round" />
        <path d="M226 104 L 236 210" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M-10 170 L 128 160" stroke="#FFFFFF" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="64" cy="44" r="7" fill="none" stroke="#A9B4CB" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="290" cy="52" r="7" fill="none" stroke="#A9B4CB" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="300" cy="152" r="7" fill="none" stroke="#A9B4CB" strokeWidth="1.5" strokeDasharray="3 3" />
        <circle cx="70" cy="140" r="7" fill="none" stroke="#A9B4CB" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>

      {/* pin tip sits on the centre of the map, like the app */}
      <div className="pin-drop absolute inset-x-0 bottom-1/2 flex flex-col items-center">
        {name && (
          <span
            className="mb-1 max-w-[220px] truncate rounded-full bg-white px-3 py-[6px] text-[13px] font-medium shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
            style={{ color: NAVY }}
          >
            {name}
          </span>
        )}
        {/* Phosphor MapPin (fill) — the same pin as the app */}
        <svg width="40" height="40" viewBox="0 0 256 256" fill={NAVY} aria-hidden="true">
          <path d="M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z" />
        </svg>
      </div>

      <style>{`
        .pin-drop { animation: pin-drop 600ms cubic-bezier(.34,1.56,.64,1) 250ms both; }
        @keyframes pin-drop { from { transform: translateY(-60px); opacity: 0; } to { transform: none; opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .pin-drop { animation: none; } }
      `}</style>
    </div>
  );
}

export default function AddView({ place, name, area, src, campaign }: AddViewProps) {
  const params = new URLSearchParams();
  if (place) params.set('place', place);
  if (name) params.set('name', name);
  if (area) params.set('area', area);
  if (src) params.set('src', src);
  if (campaign) params.set('campaign', campaign);
  const query = params.toString() ? `?${params.toString()}` : '';
  const link = canonicalLink(`/add${query}`);

  useEffect(() => {
    if (!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) return;
    // Try once to open the app if it's installed
    const key = `pinit_add_tried_${place ?? ''}`;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      tryOpenApp(`pinit://add${query}`);
    }
  }, [place, query]);

  return (
    <main className={`${urbanist.className} min-h-screen bg-white`} style={{ color: TEXT }}>
      <div className="mx-auto flex min-h-screen max-w-[420px] flex-col px-6 pb-8 pt-6 md:justify-center md:pt-8">
        <Link href="/" className={`${buenard.className} text-[22px]`} style={{ color: NAVY }}>
          Pinit
        </Link>

        <div className="mt-6">
          <PinnedMap name={name} />
        </div>

        <h1 className={`${buenard.className} mt-7 text-[32px] leading-[1.15]`}>
          {name ?? 'Save this place'}
        </h1>
        {area && (
          <p className="mt-1 text-[16px]" style={{ color: MUTED }}>
            {area}
          </p>
        )}
        <p className="mt-4 text-[16px] leading-[1.5]" style={{ color: MUTED }}>
          Pin it to your map, and it&apos;s there the next time a friend asks where to go.
        </p>

        {/* Phones */}
        <div className="mt-auto pt-10 md:hidden">
          <button
            type="button"
            onClick={() => getAppRememberingLink(link)}
            className="block h-[52px] w-full rounded-full text-[16px] font-medium text-white"
            style={{ backgroundColor: '#0F1830' }}
          >
            Save it in Pinit
          </button>
          <button
            type="button"
            onClick={() => tryOpenApp(`pinit://add${query}`)}
            className="mt-3 block w-full py-2 text-center text-[15px]"
            style={{ color: MUTED }}
          >
            Already have Pinit? <span className="font-medium" style={{ color: NAVY }}>Open it</span>
          </button>
        </div>

        {/* Computers */}
        <div className="mt-10 hidden items-center gap-5 md:flex">
          <QRCode value={link} size={104} level="M" fgColor={NAVY} bgColor="#FFFFFF" />
          <p className="text-[15px] leading-[1.5]" style={{ color: MUTED }}>
            Scan with your phone&apos;s camera to save it in Pinit.
          </p>
        </div>
      </div>
    </main>
  );
}
