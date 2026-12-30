import type { MetadataRoute } from "next";

// Public pages only. Link pages (/location, /add, /invite, /u) are personal and noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://pinit.website/", changeFrequency: "monthly", priority: 1 },
    { url: "https://pinit.website/support", changeFrequency: "yearly", priority: 0.5 },
    { url: "https://pinit.website/privacy", changeFrequency: "yearly", priority: 0.3 },
    { url: "https://pinit.website/terms", changeFrequency: "yearly", priority: 0.3 },
  ];
}
