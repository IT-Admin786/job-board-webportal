import { formatDistanceToNow } from "date-fns";

import { DateFormat } from "@/lib/constants";
import type { Nullable } from "@/lib/types";
import { safeDateParse } from "./common";

/**
 * Pure presentation helpers. No side effects, no data fetching.
 */

/** Formats a single amount as USD, e.g. "$140K" (compact) or "$140,000.00" (standard). */
export function formatMoney(value: Nullable<number>, isCompact = false): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: isCompact ? "compact" : "standard",
  }).format(value ?? 0);
}

/** Formats a money range for display, e.g. "$130K – $175K". */
export function formatMoneyRange(
  min: Nullable<number>,
  max: Nullable<number>,
  isCompact = false,
): string {
  return `${formatMoney(min, isCompact)} – ${formatMoney(max, isCompact)}`;
}

/** Formats a posted date as a relative label, e.g. "3 days ago". */
export function formatPostedLabel(dateString: Nullable<string>): string {
  const posted = safeDateParse(dateString, DateFormat.DATE_IN_Y_M_D);
  if (!posted) return "Recently posted";

  return formatDistanceToNow(posted, { addSuffix: true });
}

/** Returns the initial letter(s) used for an avatar placeholder. */
export function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}
