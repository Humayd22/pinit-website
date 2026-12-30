/* eslint-disable @next/next/no-img-element */

// App Store and Google Play badges (Figma "Badge / App Store", "Badge / Google Play").
// Phase 0: the look only. Phase 1 wires the links (store referrer, clipboard handoff).

export const APP_STORE_URL = "https://apps.apple.com/app/id6772275587";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.pinit.mobile";

function Badge({ href, icon, iconSize, iconTop, small, big, label }: {
  href: string;
  icon: string;
  iconSize: number;
  iconTop: number;
  small: string;
  big: string;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="relative block h-[52px] w-[180px] shrink-0 overflow-hidden rounded-[14.56px] bg-aura-brand font-body text-content-inverse transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-bubble"
    >
      <img src={icon} alt="" width={iconSize} height={iconSize} className="absolute left-4" style={{ top: iconTop }} />
      <span className="absolute left-[50px] top-[9.36px] text-[10px] leading-[12px]">{small}</span>
      <span className="absolute left-[50px] top-[19.76px] text-[18px] font-semibold leading-[22px]">{big}</span>
    </a>
  );
}

export default function StoreButtons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <Badge href={APP_STORE_URL} icon="/aura/icon-apple.svg" iconSize={24} iconTop={13} small="Download on the" big="App Store" label="Download on the App Store" />
      <Badge href={PLAY_STORE_URL} icon="/aura/icon-google-play.svg" iconSize={22} iconTop={15} small="Get it on" big="Google Play" label="Get it on Google Play" />
    </div>
  );
}
