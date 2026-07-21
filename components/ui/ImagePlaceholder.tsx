import { cn } from "@/lib/utils";

/**
 * Accessible image placeholder rendered as a styled, framed "photograph":
 * a warm duotone gradient, a film-grain layer, a soft vignette, and corner
 * registration ticks. Real images can later be dropped in by swapping this
 * for a next/image element — the props (alt, aspect, label) already mirror
 * what a real image component needs.
 */
export function ImagePlaceholder({
  alt,
  aspect = "aspect-square",
  gradient = "from-[#3a3026] via-[#1a1714] to-black",
  className,
  children,
  framed = true,
}: {
  /** Alt text used as an accessible label for the placeholder. */
  alt: string;
  /** Tailwind aspect utility. */
  aspect?: string;
  /** Tailwind gradient color stops. */
  gradient?: string;
  className?: string;
  children?: React.ReactNode;
  /** Render the corner registration ticks and inset frame. */
  framed?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "group relative flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br",
        gradient,
        aspect,
        "frame-hover",
        className,
      )}
    >
      {/* Top-down lighting bloom so the gradient reads as lit photography. */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_15%,rgba(243,236,222,0.10),transparent_55%)]" />
      {/* Vignette for depth. */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.55))]" />
      {/* Film grain. */}
      <div className="grain-overlay pointer-events-none absolute inset-0" />

      {/* Corner registration ticks — a refined editorial detail. */}
      {framed ? <CornerTicks /> : null}

      {children ? (
        <div className="relative z-10 px-5 text-center text-ivory/70">{children}</div>
      ) : null}
    </div>
  );
}

/** Four small L-shaped corner marks for a "registered" framing look. */
function CornerTicks() {
  const tick =
    "absolute h-3 w-3 border-accent/50 transition-colors duration-500 group-hover:border-accent";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-3 z-10">
      <span className={cn(tick, "left-0 top-0 border-l border-t")} />
      <span className={cn(tick, "right-0 top-0 border-r border-t")} />
      <span className={cn(tick, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(tick, "bottom-0 right-0 border-b border-r")} />
    </div>
  );
}
