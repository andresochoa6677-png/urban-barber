/**
 * Lightweight className combiner.
 * Avoids an extra dependency while keeping call sites readable.
 * Filters out falsy values and joins the rest with a space.
 */
export type ClassValue = string | false | null | undefined;

export function cn(...inputs: ClassValue[]): string {
  return inputs.filter(Boolean).join(" ");
}
