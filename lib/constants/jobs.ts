import type { ApiJobContractType, ApiJobLocationType } from "@/lib/schemas/jobs";
import type { BadgeTone, ExperienceLevel, JobType, WorkMode } from "@/lib/types";

export const JOB_TYPE_LABELS: Record<JobType, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  contract: "Contract",
  internship: "Internship",
  temporary: "Temporary",
};

export const WORK_MODE_LABELS: Record<WorkMode, string> = {
  onsite: "Onsite",
  hybrid: "Hybrid",
  remote: "Remote",
};

export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  entry: "Entry Level",
  mid: "Mid Level",
  senior: "Senior",
  executive: "Executive",
};

/** Tone chosen so meaning is reinforced by label text, never color alone. */
export const WORK_MODE_TONE: Record<WorkMode, BadgeTone> = {
  onsite: "neutral",
  hybrid: "accent",
  remote: "success",
};

export const CONTRACT_TYPE_TO_JOB_TYPE: Record<ApiJobContractType, JobType> = {
  full_time: "full-time",
  part_time: "part-time",
  contract: "contract",
  temporary: "temporary",
  internship: "internship",
};

export const LOCATION_TYPE_TO_WORK_MODE: Record<ApiJobLocationType, WorkMode> = {
  remote: "remote",
  on_site: "onsite",
  hybrid: "hybrid",
};
