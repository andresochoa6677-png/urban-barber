import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

export type { ButtonVariant, ButtonSize };

const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50";

const variantClasses: Record<ButtonVariant, string> = {
  // Solid gold with an animated sheen sweep on hover.
  primary:
    "bg-accent text-accent-foreground shadow-soft hover:shadow-glow hover:-translate-y-0.5",
  // Ivory button for use on dark/dark-image backgrounds.
  secondary:
    "bg-ivory text-background hover:bg-ivory/90 hover:-translate-y-0.5",
  // Hairline gold border that fills subtly on hover.
  outline:
    "border border-accent/40 bg-transparent text-foreground hover:border-accent hover:bg-accent/10 hover:text-accent",
  ghost: "bg-transparent text-foreground hover:bg-white/5",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-5 text-xs tracking-wide",
  md: "h-11 px-7 text-sm tracking-wide",
  lg: "h-13 px-9 text-sm tracking-wide",
};

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

/**
 * Polymorphic button that renders as an <a> when `href` is provided, and a
 * <button> otherwise. The booking CTA and nav all share this component.
 *
 * The booking action is wired to `siteConfig.booking.url` (see BookingLink).
 */
export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: CommonProps &
  (
    | (React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
    | (React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })
  )) {
  const classes = cn(
    base,
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props as React.AnchorHTMLAttributes<HTMLAnchorElement> & {
      href: string;
    };
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {variant === "primary" ? <Sheen /> : null}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </a>
    );
  }

  const { ...rest } = props as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...rest}>
      {variant === "primary" ? <Sheen /> : null}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

/** Animated sheen that sweeps across the primary button on hover. */
function Sheen() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
    />
  );
}
