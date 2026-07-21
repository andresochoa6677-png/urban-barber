import { Clock, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/data/content";
import { fadeUp } from "@/lib/animations";

/**
 * Services section: an editorial "menu carte" rather than a card grid.
 * Each row is a numbered entry with the service name, description, duration
 * and starting price. Hovering reveals an arrow and a gold accent rule.
 */
export function Services() {
  return (
    <Section id="services" aria-labelledby="services-title" tone="raised">
      <SectionHeading
        eyebrow="What we do"
        title="Services crafted around you"
        description="From everyday cuts to full grooming rituals, every service starts with a consultation and ends with a finish you can recreate at home."
      />

      <ul className="mx-auto mt-16 max-w-5xl divide-y divide-border/70 border-y border-border/70">
        {services.map((service, i) => (
          <Reveal as="li" key={service.id} variants={fadeUp}>
            <article className="group grid grid-cols-1 items-center gap-3 py-7 transition-colors duration-300 hover:bg-white/[0.02] sm:grid-cols-[auto_1fr_auto] sm:gap-6 sm:py-8">
              {/* Index */}
              <span className="font-display text-sm text-accent/60">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Name + description */}
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-xl font-medium tracking-tight text-foreground transition-colors group-hover:text-accent sm:text-2xl">
                  {service.name}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <span className="mt-1 flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground sm:hidden">
                  <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {service.duration}
                </span>
              </div>

              {/* Price + duration */}
              <div className="flex items-center gap-5 sm:justify-end">
                <span className="flex items-center gap-1.5 text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                  <Clock className="hidden h-3.5 w-3.5 text-accent sm:block" aria-hidden="true" />
                  {service.duration}
                </span>
                <span className="flex items-baseline gap-2">
                  <span className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                    from
                  </span>
                  <span className="font-display text-2xl font-medium text-foreground">
                    {service.startingPrice}
                  </span>
                </span>
                <ArrowUpRight
                  className="hidden h-5 w-5 -translate-x-2 text-accent opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block"
                  aria-hidden="true"
                />
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
