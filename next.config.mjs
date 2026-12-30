/** @type {import('next').NextConfig} */
const nextConfig = {
  // Common spellings of the legal pages, in case a store listing or old link uses one.
  async redirects() {
    return [
      ...["/privacy-policy", "/privacy-policy.html", "/privacy.html", "/privacypolicy"].map((source) => ({ source, destination: "/privacy", permanent: true })),
      ...["/terms-and-conditions", "/terms-of-service", "/terms.html", "/tos"].map((source) => ({ source, destination: "/terms", permanent: true })),
    ];
  },
  // The Apple link file has no file extension, so it needs its type set to JSON by hand.
  // (Only the type label changes; the file itself is untouched.)
  async headers() {
    return [
      {
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "gzcsjvevdngjiuxzgsek.supabase.co",
      },
    ],
  },
};

export default nextConfig;
