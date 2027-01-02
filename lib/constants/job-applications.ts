import { RadioOption, SelectOption } from "@/lib/types";
import { EducationLevel } from "@/lib/types/job-application";
import { removeDelimiters } from "@/lib/utils";

export const GUEST_JOB_APPLICATIONS_API_PATH = "/job-applications";
/** Logged-in candidates apply here, so the application is linked to them and they can update it. */
export const CANDIDATE_JOB_APPLICATIONS_API_PATH =
  "/candidate/job-applications";

export const MAX_JOB_APPLICATION_EDUCATION_COUNT = 10;
export const MAX_JOB_APPLICATION_EMPLOYMENT_COUNT = 10;
export const MAX_JOB_APPLICATION_CERTIFICATION_COUNT = 10;

export const JOB_APPLICATION_AUTOFILL_API_PATH =
  "/contacts/application-autofill";
export const SAVED_RESUME_FALLBACK_NAME = "Active resume";
export const SAVED_COVER_LETTER_FALLBACK_NAME = "Saved cover letter";

export const EDUCATION_LEVEL_OPTIONS: SelectOption[] = Object.values(
  EducationLevel,
).map((value) => ({
  label: removeDelimiters(value),
  value,
}));

/** The name field's label for each level, since "school" reads oddly for a university. */
export const EDUCATION_INSTITUTION_LABELS: Record<EducationLevel, string> = {
  [EducationLevel.HIGH_SCHOOL]: "School Name",
  [EducationLevel.GED]: "School Name",
  [EducationLevel.UNDERGRADUATE]: "College / University Name",
  [EducationLevel.GRADUATE]: "College / University Name",
};

/** Levels a candidate can list as still in progress; school levels must be finished. */
export const PURSUABLE_EDUCATION_LEVELS: EducationLevel[] = [
  EducationLevel.UNDERGRADUATE,
  EducationLevel.GRADUATE,
];

/** The answers API stores yes/no answers as "true" and "false". */
export const SCREENING_BOOLEAN_ANSWER_OPTIONS: RadioOption[] = [
  { value: "true", label: "Yes" },
  { value: "false", label: "No" },
];

/** Form fields a resume scan never overwrites, so editing them alone doesn't call for the rescan warning. */
export const RESUME_SCAN_KEPT_FIELDS: string[] = ["resume"];

export const JOB_APPLICATION_SUBMITTED_MESSAGE = "Job application submitted";
