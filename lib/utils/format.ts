import { formatDistanceToNow } from "date-fns";

import { DateFormat } from "@/lib/constants";
import { safeDateParse } from "./common";

/**
 * Pure presentation helpers. No side effects, no data fetching.
 */

/** Formats a single salary value in short form, e.g. "$140k". */
export function formatSalaryShort(value: number, currencySymbol = "$"): string {
  if (value >= 1000) {
    const thousands = value / 1000;
    const rounded = Number.isInteger(thousands)
      ? String(thousands)
      : thousands.toFixed(1);
    return `${currencySymbol}${rounded}k`;
  }
  return `${currencySymbol}${value}`;
}

/** Formats a salary range for display, e.g. "$130k – $175k". */
export function formatSalaryRange(
  minAnnual: number,
  maxAnnual: number,
  currencySymbol = "$",
): string {
  return `${formatSalaryShort(minAnnual, currencySymbol)} – ${formatSalaryShort(
    maxAnnual,
    currencySymbol,
  )}`;
}

/** Formats a posted date as a relative label, e.g. "3 days ago". */
export function formatPostedLabel(dateString?: string | null): string {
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
