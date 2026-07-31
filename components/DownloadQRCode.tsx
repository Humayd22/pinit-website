"use client";

import QRCode from "react-qr-code";

export default function DownloadQRCode() {
  // Use production URL - localhost won't work when scanning from phone
  const downloadUrl = "https://pinit.website/download";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="rounded-card bg-white p-4 shadow-soft">
        <QRCode
          value={downloadUrl}
          size={140}
          level="M"
          fgColor="#1A1A2E"
          bgColor="#FFFFFF"
        />
      </div>
      <p className="text-center text-xs font-medium text-ink-soft">
        Scan to download
      </p>
    </div>
  );
}
