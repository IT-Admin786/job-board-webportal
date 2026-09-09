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
  if (!dateString) return "Recently posted";

  const posted = new Date(dateString);
  if (Number.isNaN(posted.getTime())) return "Recently posted";

  const days = Math.floor((Date.now() - posted.getTime()) / (1000 * 60 * 60 * 24));
  if (days <= 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 7) return `${days} days ago`;

  const weeks = Math.floor(days / 7);
  if (weeks < 5) return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;

  const months = Math.floor(days / 30);
  return months <= 1 ? "1 month ago" : `${months} months ago`;
}

/** Returns the initial letter(s) used for an avatar placeholder. */
export function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}
