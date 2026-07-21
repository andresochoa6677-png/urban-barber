import { cn } from "@/lib/utils";
import type { ClassValue } from "@/lib/utils";

/**
 * Centered max-width wrapper. Pairs with the Tailwind `container` config so
 * horizontal padding stays consistent across every section.
 */
export function Container({
  className,
  children,
}: {
  className?: ClassValue;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("container", className)}>
      {children}
    </div>
  );
}
