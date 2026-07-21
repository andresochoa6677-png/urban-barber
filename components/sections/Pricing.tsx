import { Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { BookingLink } from "@/components/ui/BookingLink";
import { pricingTiers } from "@/lib/data/content";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * Pricing section: three luxury tiers (Essentials / Signature / Ritual).
 * The featured tier is elevated, wrapped in a gold border + radial glow, and
 * labelled "Most popular". Others sit on a hairline surface.
 */
export function Pricing() {
  return (
    <Section id="pricing" aria-labelledby="pricing-title">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple, honest pricing"
        description="Three ways to visit. Every tier includes a consultation and a finish that lasts."
      />

      <ul className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
        {pricingTiers.map((tier, i) => (
          <Reveal as="li" key={tier.id} variants={fadeUp} delay={i * 0.1} className="h-full">
            <article
              className={cn(
                "relative flex h-full flex-col gap-7 overflow-hidden rounded-3xl border p-8 transition-all duration-500",
                tier.featured
                  ? "border-accent/60 bg-gradient-to-b from-accent/[0.08] to-transparent shadow-glow lg:-translate-y-4"
                  : "card-surface hover:-translate-y-1 hover:shadow-lift",
              )}
            >
              {/* Radial glow behind the featured tier. */}
              {tier.featured ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-gold-radial blur-2xl"
                />
              ) : null}

              {tier.featured ? (
                <span className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-accent-foreground">
                  Most popular
                </span>
              ) : null}

              <div className="relative flex flex-col gap-2">
                <span className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-accent">
                  {tier.name}
                </span>
                <p className="text-sm text-muted-foreground">{tier.description}</p>
              </div>

              <div className="relative flex items-baseline gap-2">
                <span className="font-display text-5xl font-medium tracking-tight text-foreground">
                  {tier.price}
                </span>
                <span className="text-sm text-muted-foreground">{tier.period}</span>
              </div>

              <ul className="relative flex flex-1 flex-col gap-3 border-t border-border/70 pt-7">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <span
                      className={cn(
                        "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                        tier.featured
                          ? "bg-accent text-accent-foreground"
                          : "border border-accent/40 text-accent",
                      )}
                    >
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="relative">
                <BookingLink
                  variant={tier.featured ? "primary" : "outline"}
                  className="w-full"
                />
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
