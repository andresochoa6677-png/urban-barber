"use client";

import { useEffect } from "react";

/**
 * Enables native smooth scrolling for anchor links and ensures anchored
 * sections land below the sticky navbar. Applied once at the root layout.
 *
 * We rely on the browser's native `scroll-behavior: smooth` (set in
 * globals.css) rather than hijacking scroll, which keeps accessibility
 * and reduced-motion behaviour intact.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Respect users who prefer reduced motion: disable smooth scroll.
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    document.documentElement.style.scrollBehavior = prefersReduced
      ? "auto"
      : "smooth";

    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return <>{children}</>;
}
