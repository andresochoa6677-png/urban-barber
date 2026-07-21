import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { aboutContent } from "@/lib/data/content";
import { slideInLeft, fadeUp } from "@/lib/animations";

/**
 * About section: brand story (two paragraphs), a layered image composition
 * with a vertical signature label, and a stat ledger. Copy is sourced from
 * `lib/data/content`.
 */
export function About() {
  return (
    <Section id="about" aria-labelledby="about-title">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Layered visual */}
        <Reveal variants={slideInLeft} as="div" className="order-2 lg:order-1">
          <div className="relative">
            <ImagePlaceholder
              alt="Interior of the Urban Barber shop"
              aspect="aspect-[4/5]"
              gradient="from-[#4a3826] via-[#1f1a14] to-black"
              className="shadow-lift"
            >
              <span className="font-display text-2xl font-medium text-ivory/80">
                Est. 2013
              </span>
            </ImagePlaceholder>

            {/* Secondary smaller framed image — overlapping for depth */}
            <div className="absolute -bottom-8 -right-6 hidden w-2/5 sm:block">
              <ImagePlaceholder
                alt="Detail of barber tools"
                aspect="aspect-[3/4]"
                gradient="from-[#2a241c] via-[#161310] to-black"
                className="border border-border shadow-lift"
                framed={false}
              />
            </div>

            {/* Vertical signature label */}
            <span
              aria-hidden="true"
              className="absolute -left-10 top-1/2 hidden -translate-y-1/2 rotate-180 text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground [writing-mode:vertical-rl] lg:block"
            >
              The Craft — Est. 2013
            </span>
          </div>
        </Reveal>

        <div className="order-1 flex flex-col gap-8 lg:order-2">
          <SectionHeading
            eyebrow={aboutContent.eyebrow}
            title={aboutContent.title}
            align="left"
          />

          <div className="flex flex-col gap-5">
            {aboutContent.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.1} variants={fadeUp}>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {p}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <dl className="grid grid-cols-2 gap-6 border-t border-border/70 pt-8 sm:grid-cols-4">
              {aboutContent.stats.map((stat) => (
                <div key={stat.id} className="flex flex-col gap-1.5">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-3xl font-medium text-gold-gradient">
                    {stat.value}
                  </dd>
                  <dd className="text-[0.7rem] uppercase tracking-[0.2em] text-muted-foreground">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
