import { RadioOption, SelectOption } from "@/lib/types";
import { EducationLevel } from "@/lib/types/job-application";
import { removeDelimiters } from "@/lib/utils";

export const MAX_JOB_APPLICATION_EDUCATION_COUNT = 10;
export const MAX_JOB_APPLICATION_EMPLOYMENT_COUNT = 10;

export const EDUCATION_LEVEL_OPTIONS: SelectOption[] = Object.values(
  EducationLevel,
).map((value) => ({
  label: removeDelimiters(value),
  value,
}));

/** The answers API stores yes/no answers as "true" and "false". */
export const SCREENING_BOOLEAN_ANSWER_OPTIONS: RadioOption[] = [
  { value: "true", label: "Yes" },
  { value: "false", label: "No" },
];

/** Form fields a resume scan never overwrites, so editing them alone doesn't call for the rescan warning. */
export const RESUME_SCAN_KEPT_FIELDS: string[] = ["resume", "screeningAnswers"];
