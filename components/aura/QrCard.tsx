import QRCode from "react-qr-code";

/**
 * "Scan to get Pinit" (Figma "Desktop QR"). Desktop only (≥ 1024 px):
 * you can't scan your own phone's screen. Phase 1 points it at /get?src=web_qr.
 */
export default function QrCard({ value = "https://pinit.website/download", className = "" }: { value?: string; className?: string }) {
  return (
    <div
      className={`hidden w-fit items-center gap-[14px] rounded-card-sm border border-aura-border bg-white py-[10px] pl-[10px] pr-[18px] font-body lg:flex ${className}`}
    >
      <QRCode value={value} size={72} level="M" fgColor="#0E1A2B" bgColor="#FFFFFF" aria-hidden="true" />
      <p className="text-[15px] font-semibold text-content-primary">Scan to get Pinit</p>
    </div>
  );
}
