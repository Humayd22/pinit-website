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

interface InviteViewProps {
  /** invite = pinit.website/invite/<code>; profile = pinit.website/u/<code> */
  kind: 'invite' | 'u';
  code: string;
  name: string | null;
  photo: string | null;
}

/**
 * The page an invite link (or profile link) opens. With Pinit installed, phones
 * open the app straight away. Without it, "Join on Pinit" goes to the store and
 * remembers the link, so after signing up the app asks "Add Sara as a friend?".
 */
export default function InviteView({ kind, code, name, photo }: InviteViewProps) {
  const path = `/${kind}/${code}`;
  const link = canonicalLink(path);
  const who = name ?? 'Your friend';
  const initial = (name ?? '').trim().charAt(0).toUpperCase() || '?';

  useEffect(() => {
    if (!/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) return;
    // Try once to open the app if it's installed
    const key = `pinit_invite_tried_${code}`;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      tryOpenApp(`pinit:/${path}`);
    }
  }, [code, path]);

  return (
    <main className={`${urbanist.className} min-h-screen bg-white`} style={{ color: TEXT }}>
      <div className="mx-auto flex min-h-screen max-w-[420px] flex-col px-6 pb-8 pt-6 md:justify-center md:pt-8">
        <Link href="/" className={`${buenard.className} text-[22px]`} style={{ color: NAVY }}>
          Pinit
        </Link>

        <div className="mt-10">
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="" className="h-[72px] w-[72px] rounded-full object-cover" />
          ) : (
            <div
              className="flex h-[72px] w-[72px] items-center justify-center rounded-full text-[28px] font-medium"
              style={{ backgroundColor: '#F2F2F2', color: '#092450' }}
            >
              {initial}
            </div>
          )}
        </div>

        <h1 className={`${buenard.className} mt-6 text-[32px] leading-[1.15]`}>
          {kind === 'invite' ? `${who} invited you to Pinit` : `${who} is on Pinit`}
        </h1>
        <p className="mt-4 text-[16px] leading-[1.5]" style={{ color: MUTED }}>
          Pinit is where you keep the places you love. Add {name ?? 'them'} as a friend to see the spots
          they recommend, and share yours.
        </p>

        {/* Phones */}
        <div className="mt-auto pt-10 md:hidden">
          <button
            type="button"
            onClick={() => getAppRememberingLink(link)}
            className="block h-[52px] w-full rounded-full text-[16px] font-medium text-white"
            style={{ backgroundColor: '#0F1830' }}
          >
            {kind === 'invite' ? `Join ${name ?? 'them'} on Pinit` : 'Get Pinit'}
          </button>
          <button
            type="button"
            onClick={() => tryOpenApp(`pinit:/${path}`)}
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
            Scan with your phone&apos;s camera to open this in Pinit.
          </p>
        </div>
      </div>
    </main>
  );
}
