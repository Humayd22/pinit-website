"use client";

import { useEffect } from "react";

const APP_STORE_URL = "https://apps.apple.com/us/app/pin-t/id6772275587";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.pinit.mobile";

export default function DownloadPage() {
  useEffect(() => {
    const userAgent = navigator.userAgent || navigator.vendor;

    // Detect iOS
    if (/iPad|iPhone|iPod/.test(userAgent)) {
      window.location.href = APP_STORE_URL;
      return;
    }

    // Detect Android
    if (/android/i.test(userAgent)) {
      window.location.href = PLAY_STORE_URL;
      return;
    }

    // Default to App Store for desktop/unknown
    window.location.href = APP_STORE_URL;
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-base">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-ink">Redirecting to app store...</h1>
        <p className="mt-4 text-ink-soft">
          If you're not redirected, please visit:
        </p>
        <div className="mt-4 flex flex-col gap-2">
          <a href={APP_STORE_URL} className="text-slate underline hover:text-ink">
            iOS App Store
          </a>
          <a href={PLAY_STORE_URL} className="text-slate underline hover:text-ink">
            Google Play Store
          </a>
        </div>
      </div>
    </div>
  );
}
