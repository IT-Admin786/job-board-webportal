import { SelectOption } from "@/lib/types";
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
