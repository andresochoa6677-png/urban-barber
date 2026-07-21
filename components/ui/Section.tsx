import { cn } from "@/lib/utils";

/**
 * Semantic section wrapper. Provides consistent vertical rhythm, an id for
 * anchor navigation, and `scroll-mt` so anchored sections clear the sticky
 * navbar. Optional `tone` switches the section's surface treatment.
 */
export function Section({
  id,
  className,
  containerClassName,
  children,
  as: Tag = "section",
  tone = "default",
}: {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  as?: "section" | "div" | "article";
  tone?: "default" | "raised" | "deep";
}) {
  const toneClass =
    tone === "raised"
      ? "bg-card/60"
      : tone === "deep"
        ? "bg-black/40"
        : "bg-transparent";

  return (
    <Tag
      id={id}
      className={cn("scroll-mt-24 py-24 sm:py-28 md:py-36", toneClass, className)}
    >
      <div className={cn("container", containerClassName)}>{children}</div>
    </Tag>
  );
}
