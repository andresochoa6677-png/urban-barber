import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";
import { blurIn } from "@/lib/animations";

type Align = "left" | "center";

/**
 * Shared section heading: an eyebrow with a gold tick, a large editorial
 * title, and an optional supporting line. Reused by every section to keep
 * the typographic rhythm consistent.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: Align;
  className?: string;
}) {
  return (
    <Reveal
      variants={blurIn}
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span className="eyebrow">
          <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="max-w-3xl font-display text-[2rem] font-medium leading-[1.05] tracking-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
