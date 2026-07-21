"use client";

import { motion } from "framer-motion";
import { ArrowDown, Star } from "lucide-react";
import { siteConfig } from "@/lib/config/site";
import {
  blurIn,
  fadeUp,
  slideInRight,
  staggerHero,
  viewportOnce,
} from "@/lib/animations";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

/**
 * Hero section. A full-viewport, asymmetrical editorial intro: oversized
 * display headline with a gold-italic accent, supporting copy, dual CTAs,
 * a trust badge, an inline stat ledger, and a layered framed image with
 * floating decorative elements. Animates in cinematically on load.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-32 pb-20"
      aria-labelledby="hero-title"
    >
      {/* Ambient backdrops */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_15%,rgba(194,161,101,0.14),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_15%_85%,rgba(194,161,101,0.07),transparent_50%)]"
      />

      {/* Floating decorative monogram */}
      <motion.span
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.04 }}
        transition={{ duration: 1.4, delay: 0.6 }}
        className="pointer-events-none absolute -right-10 bottom-10 z-0 select-none font-display text-[28rem] leading-none text-accent"
      >
        UB
      </motion.span>

      <div className="container relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
        {/* Copy */}
        <motion.div
          variants={staggerHero}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-7"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-3 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium text-muted-foreground backdrop-blur-sm"
          >
            <span className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-accent text-accent"
                  aria-hidden="true"
                />
              ))}
            </span>
            <span className="h-3 w-px bg-border" />
            Rated 4.9 by 1,200+ clients
          </motion.span>

          <motion.h1
            id="hero-title"
            variants={blurIn}
            className="font-display text-display-lg font-medium leading-[0.98] tracking-tight text-foreground"
          >
            Sharp cuts.
            <br />
            <span className="italic text-gold-gradient">Timeless</span> craft.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            {siteConfig.description}
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4">
            <Button href={siteConfig.booking.url} size="lg">
              {siteConfig.booking.label}
            </Button>
            <Button href="#services" variant="outline" size="lg">
              Explore services
            </Button>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-4 flex flex-wrap gap-x-12 gap-y-5 border-t border-border/70 pt-7"
          >
            {[
              { value: "12+", label: "Years" },
              { value: "48k", label: "Cuts delivered" },
              { value: "6", label: "Master barbers" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-3xl font-medium text-foreground">
                  {s.value}
                </dd>
                <dd className="text-[0.7rem] uppercase tracking-[0.25em] text-muted-foreground">
                  {s.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Layered visual */}
        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate="visible"
          viewport={viewportOnce}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          {/* Primary framed image */}
          <ImagePlaceholder
            alt="Barber at work on a precision fade"
            aspect="aspect-[4/5]"
            gradient="from-[#3a2f22] via-[#1a1714] to-black"
            className="shadow-lift"
          >
            <span className="font-display text-2xl font-medium tracking-tight text-ivory/80">
              {siteConfig.name}
            </span>
          </ImagePlaceholder>

          {/* Floating "est." card — layered asymmetry */}
          <motion.div
            initial={{ opacity: 0, y: 20, x: -20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-4 bottom-12 hidden rounded-2xl border border-border bg-card/90 p-5 shadow-lift backdrop-blur-md sm:block lg:-left-10"
          >
            <p className="font-display text-3xl font-medium text-accent">Est.</p>
            <p className="font-display text-3xl font-medium text-foreground">2013</p>
            <p className="mt-1 text-[0.65rem] uppercase tracking-[0.25em] text-muted-foreground">
              Brooklyn, NY
            </p>
          </motion.div>

          {/* Floating rating chip */}
          <motion.div
            initial={{ opacity: 0, y: -20, x: 20 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            transition={{ duration: 0.8, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -right-3 top-10 hidden rounded-full border border-border bg-card/90 px-4 py-2 shadow-lift backdrop-blur-md sm:flex sm:items-center sm:gap-2 lg:-right-8"
          >
            <Star className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
            <span className="text-sm font-medium text-foreground">4.9</span>
            <span className="text-xs text-muted-foreground">/ Google</span>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground lg:flex"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-border p-1">
          <span className="h-2 w-1 animate-scroll-cue rounded-full bg-accent" />
        </span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
