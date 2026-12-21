import type { ApiApplicantEmploymentHistory } from "@/lib/schemas";
import { formatMonthYear, hasText } from "./common";

/** "Jan 2020 – Present", or the one end that is known; null when neither is. */
export function getEmploymentDateRange(
  employment: Pick<
    ApiApplicantEmploymentHistory,
    "fromDate" | "toDate" | "currentlyWorking"
  >,
) {
  const fromDate = formatMonthYear(employment.fromDate);
  const toDate =
    employment.currentlyWorking === true
      ? "Present"
      : formatMonthYear(employment.toDate);

  return hasText(fromDate) && hasText(toDate)
    ? `${fromDate} – ${toDate}`
    : (fromDate ?? toDate);
}

export function getEmploymentLocation(
  employment: Pick<
    ApiApplicantEmploymentHistory,
    "employerCity" | "employerState"
  >,
) {
  return [employment.employerCity, employment.employerState]
    .filter(hasText)
    .join(", ");
}

/** Who the candidate worked for: the employer, or the school when no employer is named. */
export function getEmploymentEmployerName(
  employment: Pick<
    ApiApplicantEmploymentHistory,
    "employerName" | "schoolName"
  >,
) {
  return hasText(employment.employerName)
    ? employment.employerName
    : employment.schoolName;
}
