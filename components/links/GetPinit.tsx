import StoreButtons from "@/components/aura/StoreButtons";
import QrCard from "@/components/aura/QrCard";

/**
 * The store badges as they sit on the link pages (Figma: two 46-high badges side by
 * side), plus, on computers, a QR of this same page so it can be opened on a phone.
 * `link` is this page's full URL (with ?src / ?campaign) so the install remembers it.
 */
export default function GetPinit({ link, src, campaign, qrLabel = "Scan to open on your phone" }: { link?: string; src?: string; campaign?: string; qrLabel?: string }) {
  return (
    <>
      <StoreButtons pinitLink={link} src={src ?? (link ? undefined : "link_not_found")} campaign={campaign} className="[--badge-gap:10px] [--badge-s:0.944]" />
      {link && <QrCard value={link} label={qrLabel} />}
    </>
  );
}
