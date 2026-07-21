import Link from "next/link";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

/**
 * Brand logo / wordmark. Renders an engraved "UB" monogram inside a
 * hairline gold ring, paired with the shop name in the display serif.
 * Links back to the top of the page.
 */
export function Logo({
  className,
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="#top"
      onClick={onClick}
      className={cn(
        "group flex items-center gap-3 transition-opacity hover:opacity-90",
        className,
      )}
      aria-label={`${siteConfig.name} — home`}
    >
      <span className="relative flex h-10 w-10 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-accent/40 transition-colors duration-500 group-hover:border-accent" />
        <span className="absolute inset-[3px] rounded-full border border-accent/15" />
        <span className="font-display text-sm font-semibold tracking-tight text-accent">
          UB
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-base font-semibold tracking-[0.02em] text-foreground">
          {siteConfig.name}
        </span>
        <span className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.34em] text-muted-foreground">
          Barber
        </span>
      </span>
    </Link>
  );
}
