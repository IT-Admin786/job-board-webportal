import { ApiApplicantEmploymentHistory } from "@/lib/schemas";
import {
  getEmploymentDateRange,
  getEmploymentEmployerName,
  getEmploymentLocation,
  hasText,
} from "@/lib/utils";

interface CandidateWorkExperienceDetailsProps {
  employment: ApiApplicantEmploymentHistory;
}

/** The lines under an experience's title: employer, dates, location and description. */
export function CandidateWorkExperienceDetails({
  employment,
}: CandidateWorkExperienceDetailsProps) {
  return (
    <>
      <p className="text-body-sm text-foreground">
        {getEmploymentEmployerName(employment)}
      </p>
      <p className="text-body-sm text-muted-foreground">
        {[getEmploymentDateRange(employment), getEmploymentLocation(employment)]
          .filter(hasText)
          .join(" · ")}
      </p>
      {hasText(employment.description) && (
        <p className="mt-1 text-body-sm whitespace-pre-line text-muted-foreground">
          {employment.description}
        </p>
      )}
    </>
  );
}
