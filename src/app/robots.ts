import type { MetadataRoute } from "next";

// Normal crawling is fine; heavy media is off-limits to well-behaved bots.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/videos/", "/models/"],
    },
  };
}
