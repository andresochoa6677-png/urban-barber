import { Award, Sparkles, ShieldCheck, Clock3, MessagesSquare, Gift } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { features } from "@/lib/data/content";
import { blurIn, fadeUp } from "@/lib/animations";
import type { Feature } from "@/lib/types";

const featureIcons: Record<Feature["id"], React.ComponentType<{ className?: string }>> = {
  "master-barbers": Award,
  "premium-products": Sparkles,
  "single-use-tools": ShieldCheck,
  punctual: Clock3,
  consultation: MessagesSquare,
  loyalty: Gift,
};

/**
 * Why Choose Us section: an asymmetric editorial layout — a sticky intro
 * column on the left and a two-column feature list on the right. Icon chips
 * warm to gold on hover.
 */
export function WhyChooseUs() {
  return (
    <Section id="why-us" aria-labelledby="why-us-title">
      <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        {/* Intro column */}
        <Reveal variants={blurIn} className="lg:sticky lg:top-32 lg:self-start">
          <span className="eyebrow">
            <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
            Why Urban Barber
          </span>
          <h2
            id="why-us-title"
            className="mt-5 font-display text-[2rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            The details that make the difference
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            We sweat the small things so you do not have to. Here is what sets
            a visit to Urban Barber apart.
          </p>
          <div className="mt-8 h-px w-24 bg-hairline bg-[length:200%_100%]" />
        </Reveal>

        {/* Feature list */}
        <ul className="grid gap-x-10 gap-y-2 sm:grid-cols-2">
          {features.map((feature, i) => {
            const Icon = featureIcons[feature.id];
            return (
              <Reveal as="li" key={feature.id} variants={fadeUp} delay={(i % 2) * 0.08}>
                <article className="group flex h-full flex-col gap-4 border-t border-border/70 py-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-accent transition-all duration-300 group-hover:border-accent/60 group-hover:bg-accent/10 group-hover:shadow-glow">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-medium tracking-tight text-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
