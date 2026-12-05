import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.APP_URL || "http://localhost:3000";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/dashboard",
        "/days",
        "/week",
        "/calendar",
        "/lexicon",
        "/export",
        "/guide",
        "/notifications",
        "/profile",
        "/settings",
        "/held",
        "/admin",
        "/api",
      ],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
