import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Accessible star rating display. Renders filled stars for the rating and
 * empty stars for the remainder up to `max`, with an aria-label describing
 * the score.
 */
export function StarRating({
  rating,
  max = 5,
  className,
  size = "sm",
}: {
  rating: number;
  max?: number;
  className?: string;
  size?: "sm" | "md";
}) {
  const dim = size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <div
      className={cn("flex items-center gap-0.5", className)}
      role="img"
      aria-label={`Rated ${rating} out of ${max} stars`}
    >
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            dim,
            i < rating
              ? "fill-accent text-accent drop-shadow-[0_0_6px_rgba(194,161,101,0.5)]"
              : "text-border",
          )}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}
