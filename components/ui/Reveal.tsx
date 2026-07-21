"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * Scroll-reveal wrapper. Animates its children into view once using Framer
 * Motion's `whileInView`. The default variant is `fadeUp`; pass `variants`
 * to use `fadeIn` or `scaleIn` from `lib/animations`.
 *
 * Usage:
 *   <Reveal><h2>...</h2></Reveal>
 *   <Reveal variants={scaleIn} delay={0.1}>...</Reveal>
 */
export function Reveal({
  children,
  className,
  variants = fadeUp,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "span";
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={cn(className)}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
