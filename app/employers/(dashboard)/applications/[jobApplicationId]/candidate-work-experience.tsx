import { parseISO } from "date-fns";

import { DateFormat } from "@/lib/constants";
import { ApiApplicantEmploymentHistory } from "@/lib/schemas";
import { safeDateFormat } from "@/lib/utils";
import { CandidateSectionCard } from "./candidate-section-card";

interface CandidateWorkExperienceProps {
  employmentHistories?: ApiApplicantEmploymentHistory[] | null;
}

function formatMonthYear(date: string) {
  return safeDateFormat(parseISO(date), DateFormat.MONTH_YEAR, null);
}

export function CandidateWorkExperience({
  employmentHistories,
}: CandidateWorkExperienceProps) {
  return (
    <CandidateSectionCard title="Work Experience">
      {!employmentHistories ? (
        <p className="text-body-sm text-muted-foreground">
          Work experience isn&apos;t available yet.
        </p>
      ) : employmentHistories.length === 0 ? (
        <p className="text-body-sm text-muted-foreground">
          No work experience listed.
        </p>
      ) : (
        <ul className="flex flex-col gap-4">
          {employmentHistories.map((employment) => {
            const fromDate = formatMonthYear(employment.fromDate);
            const toDate =
              employment.currentlyWorking === true
                ? "Present"
                : employment.toDate && formatMonthYear(employment.toDate);
            const location = [employment.employerCity, employment.employerState]
              .filter(Boolean)
              .join(", ");

            return (
              <li
                key={employment.jobEmploymentHistoryId}
                className="wrap-break-word"
              >
                <p className="text-body-md font-semibold text-foreground">
                  {employment.title}
                </p>
                <p className="text-body-sm text-foreground">
                  {employment.employerName || employment.schoolName}
                </p>
                <p className="text-body-sm text-muted-foreground">
                  {[
                    fromDate && toDate
                      ? `${fromDate} – ${toDate}`
                      : fromDate || toDate,
                    location,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                {employment.description && (
                  <p className="mt-1 text-body-sm whitespace-pre-line text-muted-foreground">
                    {employment.description}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </CandidateSectionCard>
  );
}
