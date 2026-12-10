'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { canonicalLink, getAppRememberingLink, tryOpenApp } from '@/lib/appHandoff';

interface AddViewProps {
  place?: string;
  src?: string;
  campaign?: string;
}

export default function AddView({ place, src, campaign }: AddViewProps) {
  const params = new URLSearchParams();
  if (place) params.set('place', place);
  if (src) params.set('src', src);
  if (campaign) params.set('campaign', campaign);
  const query = params.toString() ? `?${params.toString()}` : '';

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
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-6 text-center">
      <div className="max-w-sm w-full">
        <h1 className="text-[28px] font-semibold text-[#0E192B]">Save this place to Pinit</h1>
        <p className="mt-3 text-[16px] text-gray-500">
          Pinit keeps the places you love on one map, ready to share with friends.
        </p>

        <div className="mt-8 space-y-3">
          <button
            type="button"
            onClick={() => getAppRememberingLink(canonicalLink(`/add${query}`))}
            className="block w-full px-6 py-4 bg-[#0E192B] text-white rounded-[14px] font-medium text-[17px] hover:bg-[#1a2738] transition-colors"
          >
            Get Pinit
          </button>
          <button
            type="button"
            onClick={() => tryOpenApp(`pinit://add${query}`)}
            className="block w-full px-6 py-4 bg-white text-[#0E192B] border-2 border-[#0E192B] rounded-[14px] font-medium text-[17px] hover:bg-gray-50 transition-colors"
          >
            I already have Pinit
          </button>
        </div>

        <p className="mt-6 text-[13px] text-gray-400">
          After installing, open Pinit and this place will be ready to save.
        </p>
        <Link href="/" className="mt-8 inline-block text-[14px] text-gray-500 underline">
          What is Pinit?
        </Link>
      </div>
    </div>
  );
}
