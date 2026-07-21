import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";

/**
 * Web app manifest. Provides install metadata and a branded theme for
 * mobile browsers and PWA contexts.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0b",
    theme_color: "#0a0a0b",
    categories: ["beauty", "lifestyle"],
  };
}
