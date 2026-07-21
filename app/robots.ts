import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

/**
 * robots.txt — allow all crawlers, point them at the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
