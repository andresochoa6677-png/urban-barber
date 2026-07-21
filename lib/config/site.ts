import type { SiteConfig } from "@/lib/types";

/**
 * Central site configuration.
 * Navigation, contact details and business hours all live here so that
 * layout components and metadata share a single source of truth.
 */
export const siteConfig: SiteConfig = {
  name: "Urban Barber",
  tagline: "Sharp cuts. Timeless craft.",
  description:
    "Urban Barber is a premium urban barbershop offering precision haircuts, traditional hot-towel shaves and modern grooming in a refined, relaxed setting.",
  url: "https://urbanbarber.example.com",
  email: "hello@urbanbarber.example.com",
  phone: "(555) 018-2477",
  phoneHref: "tel:+15550182477",
  address: {
    line1: "248 Hollow Street",
    line2: "Suite 4",
    city: "Brooklyn, NY 11211",
  },
  mapUrl: "https://maps.google.com/?q=248+Hollow+Street+Brooklyn+NY",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    tiktok: "https://tiktok.com",
  },
  /**
   * Booking is wired to an external booking platform (e.g. Booksy, Fresha).
   * Point `url` at the live booking portal and flip `enabled` to true when
   * the integration is ready.
   */
  booking: {
    url: "https://booksy.example.com/urban-barber",
    label: "Book an appointment",
    enabled: true,
  },
  hours: [
    { day: "Monday", hours: "9:00 AM – 7:00 PM" },
    { day: "Tuesday", hours: "9:00 AM – 7:00 PM" },
    { day: "Wednesday", hours: "9:00 AM – 7:00 PM" },
    { day: "Thursday", hours: "9:00 AM – 9:00 PM" },
    { day: "Friday", hours: "8:00 AM – 8:00 PM" },
    { day: "Saturday", hours: "8:00 AM – 6:00 PM" },
    { day: "Sunday", hours: "Closed", closed: true },
  ],
  nav: [
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Why Us", href: "#why-us" },
    { label: "Barbers", href: "#barbers" },
    { label: "Gallery", href: "#gallery" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
};
