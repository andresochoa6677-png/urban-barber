import { CalendarDays } from "lucide-react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { siteConfig } from "@/lib/config/site";
import { cn } from "@/lib/utils";

/**
 * Central booking call-to-action.
 *
 * Wired to `siteConfig.booking.url` and ready for integration with an
 * external booking platform (Booksy, Fresha, Square, etc.). When the
 * integration is live, just set `booking.enabled` and `booking.url` in
 * `lib/config/site.ts`.
 */
export function BookingLink({
  label = siteConfig.booking.label,
  variant = "primary",
  size = "md",
  className,
  withIcon = true,
}: {
  label?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  withIcon?: boolean;
}) {
  return (
    <Button
      href={siteConfig.booking.url}
      variant={variant}
      size={size}
      className={cn(className)}
      aria-label={`${label} — opens booking platform in a new tab`}
    >
      {withIcon ? <CalendarDays className="h-4 w-4" aria-hidden="true" /> : null}
      {label}
    </Button>
  );
}
