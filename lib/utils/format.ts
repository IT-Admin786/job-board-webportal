import { formatDistanceToNow } from "date-fns";

import { DateFormat, FALLBACK_VALUE } from "@/lib/constants";
import {
  type BadgeTone,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
} from "@/lib/types";
import { safeDateParse } from "./common";

const PAY_CYCLE_SUFFIX: Record<JobPayCycleEnum, string> = {
  [JobPayCycleEnum.HOURLY]: "/hr",
  [JobPayCycleEnum.DAILY]: "/day",
  [JobPayCycleEnum.WEEKLY]: "/wk",
  [JobPayCycleEnum.MONTHLY]: "/mo",
  [JobPayCycleEnum.YEARLY]: "/yr",
  [JobPayCycleEnum.ANNUALLY]: "/yr",
};

const CONTRACT_TYPE_TONE: Record<JobContractTypeEnum, BadgeTone> = {
  [JobContractTypeEnum.FULL_TIME]: "info",
  [JobContractTypeEnum.PART_TIME]: "neutral",
  [JobContractTypeEnum.CONTRACT]: "warning",
  [JobContractTypeEnum.TEMPORARY]: "warning",
  [JobContractTypeEnum.INTERNSHIP]: "accent",
};

const LOCATION_TYPE_TONE: Record<JobLocationTypeEnum, BadgeTone> = {
  [JobLocationTypeEnum.REMOTE]: "success",
  [JobLocationTypeEnum.ON_SITE]: "neutral",
  [JobLocationTypeEnum.HYBRID]: "accent",
};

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
