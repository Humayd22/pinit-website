import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/dev/", "/get"] },
    sitemap: "https://pinit.website/sitemap.xml",
  };
}
