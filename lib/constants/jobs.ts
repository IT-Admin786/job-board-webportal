import {
  type BadgeTone,
  type ExperienceLevel,
  JobContractTypeEnum,
  JobLocationTypeEnum,
} from "@/lib/types";

export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  entry: "Entry Level",
  mid: "Mid Level",
  senior: "Senior",
  executive: "Executive",
};

export const CONTRACT_TYPE_LABELS: Record<JobContractTypeEnum, string> = {
  [JobContractTypeEnum.FULL_TIME]: "Full-time",
  [JobContractTypeEnum.PART_TIME]: "Part-time",
  [JobContractTypeEnum.CONTRACT]: "Contract",
  [JobContractTypeEnum.TEMPORARY]: "Temporary",
  [JobContractTypeEnum.INTERNSHIP]: "Internship",
};

export const LOCATION_TYPE_LABELS: Record<JobLocationTypeEnum, string> = {
  [JobLocationTypeEnum.ON_SITE]: "Onsite",
  [JobLocationTypeEnum.HYBRID]: "Hybrid",
  [JobLocationTypeEnum.REMOTE]: "Remote",
};

/** Tone chosen so meaning is reinforced by label text, never color alone. */
export const LOCATION_TYPE_TONE: Record<JobLocationTypeEnum, BadgeTone> = {
  [JobLocationTypeEnum.ON_SITE]: "neutral",
  [JobLocationTypeEnum.HYBRID]: "accent",
  [JobLocationTypeEnum.REMOTE]: "success",
};
