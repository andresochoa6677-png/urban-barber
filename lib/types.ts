/**
 * Shared content types used across the site.
 * Keeping them in one place avoids drift between the data layer and the
 * components that render it.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: string;
  startingPrice: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
}

export interface Barber {
  id: string;
  name: string;
  role: string;
  bio: string;
  specialties: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  /** Tailwind aspect ratio utility, e.g. "aspect-square" / "aspect-[4/5]" */
  aspect: string;
  /** Gradient classes for the placeholder. */
  gradient: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
}

export interface PricingTier {
  id: string;
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  featured: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BusinessHours {
  day: string;
  hours: string;
  closed?: boolean;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  phoneHref: string;
  address: {
    line1: string;
    line2: string;
    city: string;
  };
  mapUrl: string;
  social: {
    instagram: string;
    facebook: string;
    tiktok: string;
  };
  /** Prepared for future integration with an external booking platform. */
  booking: {
    url: string;
    label: string;
    enabled: boolean;
  };
  hours: BusinessHours[];
  nav: NavItem[];
}
