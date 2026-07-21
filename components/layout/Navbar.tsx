"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { BookingLink } from "@/components/ui/BookingLink";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu, MobileMenuToggle } from "@/components/layout/MobileMenu";

/**
 * Sticky top navigation. Renders transparent over the hero, then settles
 * into a glass surface with a hairline border once the user scrolls.
 * Nav links reveal a gold underline on hover; the booking CTA sits right.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Toggle the "scrolled" style once the user moves past the top of the page.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "glass border-b border-border/70 py-2"
          : "border-b border-transparent bg-transparent py-4",
      )}
    >
      <nav
        className="container flex items-center justify-between gap-4"
        aria-label="Primary"
      >
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="group relative rounded-full px-4 py-2 text-sm font-medium tracking-wide text-foreground/75 transition-colors hover:text-foreground"
              >
                {item.label}
                <span className="pointer-events-none absolute inset-x-4 -bottom-0.5 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-accent to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <BookingLink size="sm" className="hidden sm:inline-flex" />
          <MobileMenuToggle open={menuOpen} onClick={() => setMenuOpen((v) => !v)} />
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
