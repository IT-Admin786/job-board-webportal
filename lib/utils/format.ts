import { formatDistanceToNow } from "date-fns";

import {
  AVATAR_TONE_CLASSES,
  AVATAR_TONE_ORDER,
  CONTRACT_TYPE_TONE,
  DateFormat,
  FALLBACK_VALUE,
  LOCATION_TYPE_TONE,
  PAY_CYCLE_SUFFIX,
} from "@/lib/constants";
import type {
  BadgeTone,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
} from "@/lib/types";
import { safeDateParse } from "./common";

/**
 * Pure presentation helpers. No side effects, no data fetching.
 */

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
  if (min != null) return formatMoney(min, isCompact);
  if (max != null) return formatMoney(max, isCompact);

  return FALLBACK_VALUE;
}

/** Formats a job's pay cycle as a short suffix, e.g. "/hr" or "/yr". */
export function formatPayCycleSuffix(
  cycle: JobPayCycleEnum | null | undefined,
): string {
  return cycle ? PAY_CYCLE_SUFFIX[cycle] : "";
}

/** Maps a job's contract type to a Badge tone for consistent color-coding. */
export function getContractTypeTone(
  contractType: JobContractTypeEnum | null | undefined,
): BadgeTone {
  return contractType ? CONTRACT_TYPE_TONE[contractType] : "neutral";
}

/** Maps a job's location type to a Badge tone for consistent color-coding. */
export function getLocationTypeTone(
  locationType: JobLocationTypeEnum | null | undefined,
): BadgeTone {
  return locationType ? LOCATION_TYPE_TONE[locationType] : "neutral";
}

/** Formats a posted date as a relative label, e.g. "3 days ago". */
export function formatPostedLabel(
  dateString: string | null | undefined,
): string {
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

/** Maps a job id to a Badge tone's classes for a distinct, stable avatar color; falls back to "neutral" like the other tone getters. */
export function getAvatarToneClassName(jobId: string | null | undefined): string {
  if (!jobId) return AVATAR_TONE_CLASSES.neutral;

  const hash = jobId
    .split("")
    .reduce((total, char) => total + char.charCodeAt(0), 0);
  const tone = AVATAR_TONE_ORDER[hash % AVATAR_TONE_ORDER.length];

  return AVATAR_TONE_CLASSES[tone];
}
