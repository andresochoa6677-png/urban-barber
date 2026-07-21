import { siteConfig } from "@/lib/config/site";

type Literal = string | number | boolean | null;
type JsonObject = { [key: string]: JsonValue };
type JsonValue = Literal | JsonObject | JsonValue[];

/**
 * Build the LocalBusiness / HairSalon JSON-LD object for rich SEO.
 * Returned as a plain object so the layout can render it inside a script tag.
 */
export function getBusinessJsonLd(): JsonObject {
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.address.line1}, ${siteConfig.address.line2}`,
      addressLocality: "Brooklyn",
      addressRegion: "NY",
      postalCode: "11211",
      addressCountry: "US",
    },
    openingHoursSpecification: siteConfig.hours
      .filter((h) => !h.closed)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.day,
        description: h.hours,
      })),
    sameAs: [
      siteConfig.social.instagram,
      siteConfig.social.facebook,
      siteConfig.social.tiktok,
    ],
  };
}
