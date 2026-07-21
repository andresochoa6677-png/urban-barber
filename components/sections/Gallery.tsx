import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { gallery } from "@/lib/data/content";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * Gallery section: an editorial, mixed-rhythm grid of work samples. Tile
 * sizing alternates via the data-driven `aspect` to break the monotony of a
 * uniform grid. Hovering lifts the tile and slides up a caption + arrow.
 */
export function Gallery() {
  return (
    <Section id="gallery" aria-labelledby="gallery-title">
      <SectionHeading
        eyebrow="The work"
        title="A look inside the chair"
        description="A selection of recent cuts, shaves and details from the floor."
      />

      <ul className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-5">
        {gallery.map((item, i) => (
          <Reveal
            as="li"
            key={item.id}
            variants={fadeUp}
            delay={(i % 4) * 0.06}
            className={cn(
              // Make the first and fourth tiles span two rows for editorial rhythm.
              (i === 0 || i === 3) && "row-span-2",
            )}
          >
            <figure className="group relative h-full overflow-hidden rounded-xl">
              <ImagePlaceholder
                alt={item.caption}
                aspect={cn(item.aspect, "h-full")}
                gradient={item.gradient}
                framed={false}
                className="h-full transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />

              {/* Hover scrim + caption */}
              <figcaption className="absolute inset-0 flex translate-y-3 flex-col justify-end gap-1 bg-gradient-to-t from-black/85 via-black/10 to-transparent p-5 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-medium tracking-tight text-ivory">
                    {item.title}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </span>
                <span className="text-xs text-ivory/70">{item.caption}</span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
