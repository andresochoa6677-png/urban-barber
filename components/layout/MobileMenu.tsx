"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";
import { BookingLink } from "@/components/ui/BookingLink";
import { Logo } from "@/components/layout/Logo";
import { fadeUp, staggerFast } from "@/lib/animations";

/**
 * Full-screen mobile menu overlay. Controlled by the Navbar via `open`/`onClose`.
 * Locks body scroll while open, closes on link click or Escape, and staggers
 * the nav items in with Framer Motion for a premium feel.
 */
export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  // Lock body scroll while the menu is open.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  // Close on Escape for keyboard users.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 lg:hidden",
        open ? "pointer-events-auto" : "pointer-events-none",
      )}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        className={cn(
          "absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity duration-400",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />

      {/* Panel — full-screen editorial menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={cn(
          "absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-background p-6 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-8",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="grain-overlay pointer-events-none absolute inset-0 opacity-50" />

        <div className="relative flex items-center justify-between">
          <Logo onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-full p-2 text-foreground transition-colors hover:bg-white/5"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.nav
              key="nav"
              variants={staggerFast}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="relative mt-12 flex flex-col"
            >
              {siteConfig.nav.map((item, i) => (
                <motion.div key={item.href} variants={fadeUp} className="border-b border-border/60">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className="font-display text-xs text-accent/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-3xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent">
                      {item.label}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          ) : null}
        </AnimatePresence>

        <div className="relative mt-auto pt-6">
          <BookingLink size="lg" className="w-full" />
        </div>
      </div>
    </div>
  );
}

/** Hamburger toggle button used inside the Navbar. */
export function MobileMenuToggle({
  open,
  onClick,
}: {
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      aria-controls="mobile-menu"
      className="rounded-full p-2 text-foreground transition-colors hover:bg-white/5 lg:hidden"
    >
      {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
    </button>
  );
}
