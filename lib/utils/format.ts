import { formatDistanceToNow, isToday } from "date-fns";

import {
  AVATAR_TONE_CLASSES,
  AVATAR_TONE_ORDER,
  CONTRACT_TYPE_TONE,
  DateFormat,
  FALLBACK_VALUE,
  LOCATION_TYPE_TONE,
  PAY_CYCLE_SUFFIX,
} from "@/lib/constants";
import type { ApiCandidateApplication, ApiJobDetail } from "@/lib/schemas";
import type {
  AddressLabelParams,
  BadgeTone,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
} from "@/lib/types";
import {
  capitalize,
  hasText,
  removeDelimiters,
  safeDateFormat,
  safeDateParse,
} from "./common";

/**
 * Pure presentation helpers. No side effects, no data fetching.
 */

export function getAddressLabel(address: AddressLabelParams) {
  return [
    address.addressLine1,
    address.city,
    `${address.state}- ${address.zipCode}`,
  ]
    .filter(hasText)
    .join(", ");
}

/** Builds a job's subtitle, e.g. "Northstar Labs · 12 Main St, Austin, TX- 73301 · On site". */
export function getJobSubtitle({
  school,
  address,
  locationType,
}: Pick<ApiJobDetail, "school" | "address" | "locationType">): string {
  return [
    school?.name,
    address != null ? getAddressLabel(address) : null,
    locationType != null ? capitalize(removeDelimiters(locationType)) : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

/** Formats a single amount as USD, e.g. "$140K" (compact) or "$140,000.00" (standard). */
export function formatMoney(value: number, isCompact = false): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: isCompact ? "compact" : "standard",
  }).format(value);
}

/**
 * Formats a money range for display, e.g. "$130K – $175K". Falls back to a
 * single formatted amount when only one bound is present, or FALLBACK_VALUE
 * when neither is.
 */
export function formatMoneyRange(
  min: number | null | undefined,
  max: number | null | undefined,
  isCompact = false,
): string {
  if (min != null && max != null) {
    return `${formatMoney(min, isCompact)} – ${formatMoney(max, isCompact)}`;
  }
  if (min != null) {
    return formatMoney(min, isCompact);
  }
  if (max != null) {
    return formatMoney(max, isCompact);
  }

  return FALLBACK_VALUE;
}

/** Formats a job's pay cycle as a short suffix, e.g. "/hr" or "/yr". */
export function formatPayCycleSuffix(
  cycle: JobPayCycleEnum | null | undefined,
): string {
  return cycle != null ? PAY_CYCLE_SUFFIX[cycle] : "";
}

/** Maps a job's contract type to a Badge tone for consistent color-coding. */
export function getContractTypeTone(
  contractType: JobContractTypeEnum | null | undefined,
): BadgeTone {
  return contractType != null ? CONTRACT_TYPE_TONE[contractType] : "neutral";
}

/** Maps a job's location type to a Badge tone for consistent color-coding. */
export function getLocationTypeTone(
  locationType: JobLocationTypeEnum | null | undefined,
): BadgeTone {
  return locationType != null ? LOCATION_TYPE_TONE[locationType] : "neutral";
}

/** Formats a posted date as a relative label, e.g. "3 days ago". */
export function formatPostedLabel(
  dateString: string | null | undefined,
): string {
  const posted = safeDateParse(dateString, DateFormat.DATE_IN_Y_M_D);
  if (posted == null) {
    return "Recently posted";
  }

  return formatDistanceToNow(posted, { addSuffix: true });
}

/** Formats a change time relative to now, e.g. "today" or "2 days ago". */
export function formatLastUpdatedLabel(date: Date): string {
  if (isToday(date)) {
    return "today";
  }

  return formatDistanceToNow(date, { addSuffix: true });
}

/** A job's city and state, e.g. "Brooklyn, NY", falling back to its location type. */
export function getApplicationLocationLabel({
  address,
  locationType,
}: Pick<ApiCandidateApplication["job"], "address" | "locationType">): string {
  const cityState = [
    address?.city,
    hasText(address?.stateCode) ? address.stateCode : address?.state,
  ]
    .filter(Boolean)
    .join(", ");

  if (cityState !== "") {
    return cityState;
  }
  if (locationType != null) {
    return capitalize(removeDelimiters(locationType));
  }

  return FALLBACK_VALUE;
}

/** Returns the initial letter(s) used for an avatar placeholder. */
export function initialsFromName(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "?";
  }
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
}

/** Picks a random Badge tone's classes to vary avatar colors across cards. */
export function getAvatarToneClassName(jobId: string): string {
  const firstLetterAscii = jobId.charCodeAt(0);
  const tone = AVATAR_TONE_ORDER[firstLetterAscii % AVATAR_TONE_ORDER.length];

  return AVATAR_TONE_CLASSES[tone];
}

/** Formats an API "yyyy-MM-dd" date for display, e.g. "07-01-2025". */
export function formatApiDate(dateString: string | null | undefined): string {
  return safeDateFormat(
    safeDateParse(dateString, DateFormat.DATE_IN_Y_M_D),
    DateFormat.DATE,
  );
}

const FILE_SIZE_UNITS = ["B", "KB", "MB", "GB"];

/** Formats a byte count for display, e.g. 204800 → "200 KB". */
export function formatFileSize(bytes: number): string {
  let size = bytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < FILE_SIZE_UNITS.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }

  const rounded = unitIndex === 0 ? size : Math.round(size * 10) / 10;

  return `${rounded} ${FILE_SIZE_UNITS[unitIndex]}`;
}

/** Upper-cased file extension used as a file-type glyph, e.g. "resume.pdf" → "PDF". */
export function getFileExtensionLabel(fileName: string): string {
  const extension = fileName.split(".").pop();

  return hasText(extension) && extension !== fileName
    ? extension.toUpperCase()
    : "FILE";
}
