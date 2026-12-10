'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import QRCode from 'react-qr-code';
import { canonicalLink, getAppRememberingLink, tryOpenApp } from '@/lib/appHandoff';

interface AddViewProps {
  place?: string;
  name?: string;
  area?: string;
  src?: string;
  campaign?: string;
}

const NAVY = '#13224D';
const BLUE = '#2A4CC0';

/** Small illustrated map with a pin and the place's name — echoes the app */
function MapPinIllustration({ label }: { label?: string }) {
  return (
    <div className="relative mx-auto h-[168px] w-full overflow-hidden rounded-[20px] bg-[#EEF2F8]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 168" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        {/* parks and water */}
        <rect x="-10" y="96" width="120" height="90" rx="18" fill="#DDEBDF" />
        <path d="M230 -10 C 250 40, 300 60, 340 50 L 340 -10 Z" fill="#DCE7F6" />
        {/* roads */}
        <path d="M-10 60 H 340" stroke="#FFFFFF" strokeWidth="10" />
        <path d="M-10 128 C 90 120, 180 150, 340 118" stroke="#FFFFFF" strokeWidth="8" fill="none" />
        <path d="M150 -10 V 180" stroke="#FFFFFF" strokeWidth="9" />
        <path d="M262 40 V 180" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M40 -10 L 110 180" stroke="#FFFFFF" strokeWidth="5" />
        {/* other saved places, faded */}
        <circle cx="66" cy="34" r="5" fill={BLUE} opacity="0.25" />
        <circle cx="282" cy="96" r="5" fill={BLUE} opacity="0.25" />
        <circle cx="210" cy="140" r="5" fill={BLUE} opacity="0.25" />
      </svg>

      {/* the pin */}
      <div className="absolute left-1/2 top-[62%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
        {label && (
          <span className="mb-1.5 max-w-[220px] truncate rounded-full bg-white px-3 py-1 text-[13px] font-semibold text-[#0F1830] shadow-[0_2px_10px_rgba(19,34,77,0.12)]">
            {label}
          </span>
        )}
        <svg width="34" height="44" viewBox="0 0 34 44" aria-hidden="true">
          <path d="M17 0C7.6 0 0 7.4 0 16.6 0 29 17 44 17 44s17-15 17-27.4C34 7.4 26.4 0 17 0z" fill={BLUE} />
          <circle cx="17" cy="16.5" r="6.5" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="absolute left-1/2 top-[62%] h-2 w-6 -translate-x-1/2 rounded-full bg-[#13224D]/15 blur-[2px]" />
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
    <main className="flex min-h-screen items-center justify-center bg-base px-5 py-10">
      <div className="w-full max-w-[400px] rounded-[28px] bg-white p-6 shadow-[0_8px_40px_rgba(19,34,77,0.08)]">
        {/* Brand */}
        <div className="mb-5 flex items-center gap-2.5">
          <Image src="/icon.png" alt="" width={32} height={32} className="rounded-[9px]" />
          <span className="text-[17px] font-bold" style={{ color: NAVY }}>
            Pinit
          </span>
        </div>

        <MapPinIllustration label={name} />

        {/* The place */}
        <div className="mt-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: BLUE }}>
            Save this place
          </p>
          <h1 className="mt-1.5 text-[26px] font-bold leading-tight" style={{ color: '#0F1830' }}>
            {name ?? 'A place worth remembering'}
          </h1>
          {area && <p className="mt-1 text-[15px] text-ink-soft">{area}</p>}
          <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
            Pin it to your map in Pinit, then share your favourite spots with friends.
          </p>
        </div>

        {/* Phones: one clear action */}
        <div className="mt-7 md:hidden">
          <button
            type="button"
            onClick={() => getAppRememberingLink(link)}
            className="block w-full rounded-full px-6 py-4 text-[17px] font-semibold text-white transition-opacity hover:opacity-90"
            style={{ backgroundColor: NAVY }}
          >
            Save it in Pinit
          </button>
          <p className="mt-4 text-center text-[14px] text-ink-soft">
            Already have the app?{' '}
            <button
              type="button"
              onClick={() => tryOpenApp(`pinit://add${query}`)}
              className="font-semibold underline underline-offset-2"
              style={{ color: NAVY }}
            >
              Open it
            </button>
          </p>
        </div>

        {/* Computers: scan with your phone */}
        <div className="mt-7 hidden items-center gap-5 rounded-[20px] bg-base p-4 md:flex">
          <div className="rounded-[14px] bg-white p-2.5">
            <QRCode value={link} size={112} level="M" fgColor={NAVY} bgColor="#FFFFFF" />
          </div>
          <div>
            <p className="text-[15px] font-semibold" style={{ color: '#0F1830' }}>
              Scan with your phone
            </p>
            <p className="mt-1 text-[14px] leading-snug text-ink-soft">
              Point your camera at the code to save this place in Pinit.
            </p>
          </div>
        </div>

        <p className="mt-6 text-center">
          <Link href="/" className="text-[13px] text-ink-soft underline underline-offset-2">
            What is Pinit?
          </Link>
        </p>
      </div>
    </main>
  );
}
