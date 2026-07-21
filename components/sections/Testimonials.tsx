import { Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StarRating } from "@/components/ui/StarRating";
import { testimonials } from "@/lib/data/content";
import { fadeUp } from "@/lib/animations";

/**
 * Testimonials section: premium review cards. Each card carries a large
 * decorative quote mark, the body quote in the display serif, a divider,
 * and an attribution row with the star rating. Cards lift on hover.
 */
export function Testimonials() {
  return (
    <Section id="testimonials" aria-labelledby="testimonials-title" tone="raised">
      <SectionHeading
        eyebrow="Word of mouth"
        title="Loved by regulars and first-timers"
        description="We let our clients do the talking."
      />

      <ul className="mt-16 grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={t.id} variants={fadeUp} delay={(i % 2) * 0.1}>
            <figure className="group card-surface flex h-full flex-col gap-6 rounded-2xl p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
              <div className="flex items-center justify-between">
                <Quote
                  className="h-9 w-9 text-accent/30 transition-colors duration-500 group-hover:text-accent/50"
                  aria-hidden="true"
                />
                <StarRating rating={t.rating} />
              </div>
              <blockquote className="flex-1 font-display text-lg font-normal leading-relaxed text-foreground/90 sm:text-xl">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-4 border-t border-border/70 pt-5">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 font-display text-sm font-medium text-accent"
                >
                  {t.author.charAt(0)}
                </span>
                <span className="flex flex-col">
                  <span className="font-medium text-foreground">{t.author}</span>
                  <span className="text-sm text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
