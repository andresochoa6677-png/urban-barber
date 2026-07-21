import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

/**
 * sitemap.xml — single-page site, so one entry for the home route.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
