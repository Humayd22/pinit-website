import QRCode from "qrcode";

/** Where the desktop QR goes: the smart /get link, tagged so we can count scans */
export const GET_APP_QR_URL = "https://pinit.website/get?src=web_qr";

/**
 * The QR as an SVG string, made on the server at build time (no image file, no
 * client JavaScript). Navy on white, error correction M, 2-module quiet zone.
 */
export async function qrSvg(value: string): Promise<string> {
  return QRCode.toString(value, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
    color: { dark: "#0E1A2B", light: "#FFFFFF" },
  });
}

/**
 * "Scan to get Pinit" (Figma "Desktop QR"). Desktop only (≥ 1024 px):
 * you can't scan your own phone's screen.
 */
export default async function QrCard({ value = GET_APP_QR_URL, label = "Scan to get Pinit", className = "" }: { value?: string; label?: string; className?: string }) {
  const svg = await qrSvg(value);
  return (
    <div
      className={`hidden w-fit items-center gap-[14px] rounded-card-sm border border-aura-border bg-white py-[10px] pl-[10px] pr-[18px] font-body lg:flex ${className}`}
    >
      <div
        className="h-[72px] w-[72px] [&>svg]:h-full [&>svg]:w-full"
        role="img"
        aria-label={`QR code: ${label}`}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <p className="text-[15px] font-semibold text-content-primary">{label}</p>
    </div>
  );
}
