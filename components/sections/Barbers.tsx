import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { barbers } from "@/lib/data/content";
import { scaleIn } from "@/lib/animations";

/**
 * Meet the Barbers section: a grid of portrait cards. On hover, a dark
 * scrim rises from the base and reveals the barber's bio and specialties,
 * while the portrait lifts slightly. Accessible by default — bio text is
 * always in the DOM, the scrim is purely decorative layering.
 */
export function Barbers() {
  return (
    <Section id="barbers" aria-labelledby="barbers-title" tone="raised">
      <SectionHeading
        eyebrow="The team"
        title="Meet the barbers"
        description="A small, hand-picked team of specialists. Each barber brings their own style, but they share one standard: every cut has to be right."
      />

      <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {barbers.map((barber, i) => (
          <Reveal as="li" key={barber.id} variants={scaleIn} delay={(i % 4) * 0.08}>
            <article className="group flex h-full flex-col">
              <div className="relative overflow-hidden rounded-xl">
                <ImagePlaceholder
                  alt={`Portrait of ${barber.name}, ${barber.role}`}
                  aspect="aspect-[4/5]"
                  gradient={
                    barber.id === "marcus-reed" || barber.id === "james-okoro"
                      ? "from-[#2a2620] via-[#161310] to-black"
                      : "from-[#4a3826] via-[#1f1a14] to-black"
                  }
                  framed={false}
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* Role chip — always visible */}
                <span className="absolute left-3 top-3 rounded-full border border-border/80 bg-background/70 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-accent backdrop-blur-sm">
                  {barber.role}
                </span>

                {/* Bio reveal on hover (desktop). */}
                <div className="absolute inset-0 flex translate-y-4 flex-col justify-end bg-gradient-to-t from-black/90 via-black/40 to-transparent p-5 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 lg:flex">
                  <p className="text-sm leading-relaxed text-ivory/85">
                    {barber.bio}
                  </p>
                </div>
              </div>

              {/* Always-visible caption */}
              <div className="mt-4 flex flex-col gap-2">
                <h3 className="font-display text-lg font-medium tracking-tight text-foreground">
                  {barber.name}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {barber.specialties.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-border/70 px-2.5 py-0.5 text-[0.7rem] text-muted-foreground"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                {/* Bio on small screens (no hover available). */}
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground lg:hidden">
                  {barber.bio}
                </p>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
