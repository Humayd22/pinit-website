import type { MetadataRoute } from "next";

// Public pages only. Link pages (/location, /add, /invite, /u) are personal and noindex.
// Add /privacy and /terms here once those pages exist.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://pinit.website/", changeFrequency: "monthly", priority: 1 },
    { url: "https://pinit.website/support", changeFrequency: "yearly", priority: 0.5 },
  ];
}
