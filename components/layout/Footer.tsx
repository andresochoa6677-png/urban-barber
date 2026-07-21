import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { Logo } from "@/components/layout/Logo";
import { BookingLink } from "@/components/ui/BookingLink";

/**
 * Site footer: a large editorial wordmark, brand statement, quick links,
 * contact details, opening hours and social. Repeats the primary nav for
 * SEO and usability.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-card/40">
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-50" />

      {/* Oversized wordmark — the signature of a high-end footer. */}
      <div className="relative container border-b border-border/70 pt-16">
        <h2
          className="font-display text-[clamp(3rem,2rem+12vw,11rem)] font-medium leading-[0.85] tracking-tight text-foreground/95"
          aria-hidden="true"
        >
          Urban Barber
        </h2>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
          {siteConfig.tagline} {siteConfig.description}
        </p>
      </div>

      <div className="relative container grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="flex flex-col gap-5">
          <Logo />
          <BookingLink size="sm" variant="outline" className="w-fit" />
        </div>

        {/* Quick links */}
        <nav aria-label="Footer" className="flex flex-col gap-4">
          <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-accent">
            Explore
          </h3>
          <ul className="flex flex-col gap-2.5">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="flex flex-col gap-4">
          <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-accent">
            Visit us
          </h3>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a
                href={siteConfig.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {siteConfig.address.line1}, {siteConfig.address.line2}
                <br />
                {siteConfig.address.city}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a href={siteConfig.phoneHref} className="transition-colors hover:text-foreground">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <a
                href={`mailto:${siteConfig.email}`}
                className="transition-colors hover:text-foreground"
              >
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours + social */}
        <div className="flex flex-col gap-4">
          <h3 className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-accent">
            <Clock className="h-4 w-4" aria-hidden="true" />
            Hours
          </h3>
          <ul className="flex flex-col gap-1.5 text-sm">
            {siteConfig.hours.map((h) => (
              <li
                key={h.day}
                className="flex justify-between gap-4 text-muted-foreground"
              >
                <span>{h.day}</span>
                <span className={h.closed ? "text-muted-foreground/50" : "text-foreground"}>
                  {h.hours}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex items-center gap-4">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-muted-foreground transition-colors hover:text-accent"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-border">
        <div className="container flex flex-col items-center justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>Crafted with care in {siteConfig.address.city.split(",")[0]}.</p>
        </div>
      </div>
    </footer>
  );
}
