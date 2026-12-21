import { RadioOption, SelectOption } from "@/lib/types";
import { EducationLevel } from "@/lib/types/job-application";
import { removeDelimiters } from "@/lib/utils";

export const GUEST_JOB_APPLICATIONS_API_PATH = "/job-applications";
/** Logged-in candidates apply here, so the application is linked to them and they can update it. */
export const CANDIDATE_JOB_APPLICATIONS_API_PATH =
  "/candidate/job-applications";

export const JOB_APPLICATION_SUBMITTED_MESSAGE =
  "Your application has been submitted.";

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
export const RESUME_SCAN_KEPT_FIELDS: string[] = ["resume"];
