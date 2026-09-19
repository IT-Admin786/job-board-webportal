import type { BadgeTone } from "@/lib/types";
import {
  ExperienceLevel,
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
} from "@/lib/types";

export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  entry: "Entry Level",
  mid: "Mid Level",
  senior: "Senior",
  executive: "Executive",
};

export const PAY_CYCLE_SUFFIX: Record<JobPayCycleEnum, string> = {
  [JobPayCycleEnum.HOURLY]: "/hr",
  [JobPayCycleEnum.DAILY]: "/day",
  [JobPayCycleEnum.WEEKLY]: "/wk",
  [JobPayCycleEnum.MONTHLY]: "/mo",
  [JobPayCycleEnum.ANNUALLY]: "/yr",
  [JobPayCycleEnum.YEARLY]: "/yr",
};

export const CONTRACT_TYPE_TONE: Record<JobContractTypeEnum, BadgeTone> = {
  [JobContractTypeEnum.FULL_TIME]: "info",
  [JobContractTypeEnum.PART_TIME]: "neutral",
  [JobContractTypeEnum.CONTRACT]: "warning",
  [JobContractTypeEnum.TEMPORARY]: "warning",
  [JobContractTypeEnum.INTERNSHIP]: "accent",
};

export const LOCATION_TYPE_TONE: Record<JobLocationTypeEnum, BadgeTone> = {
  [JobLocationTypeEnum.REMOTE]: "success",
  [JobLocationTypeEnum.ON_SITE]: "neutral",
  [JobLocationTypeEnum.HYBRID]: "accent",
};

export const AVATAR_TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: "bg-muted text-muted-foreground",
  info: "bg-primary text-primary-foreground",
  accent: "bg-accent-purple text-accent-purple-foreground",
  danger: "bg-destructive text-destructive-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  primary: "bg-primary text-primary-foreground"
};

/** Tones cycled by a hash of the job id to give each card's avatar a distinct color; "neutral" is reserved as the no-id fallback. */
export const AVATAR_TONE_ORDER: BadgeTone[] = [
  "info",
  "accent",
  "danger",
  "success",
  "warning",
  "primary"
];
