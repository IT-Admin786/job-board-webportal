import { ApiApplicantEmploymentHistory } from "@/lib/schemas";
import { CandidateWorkExperienceDetails } from "./candidate-work-experience-details";

interface CandidateWorkExperienceListProps {
  employmentHistories: ApiApplicantEmploymentHistory[];
}

export function CandidateWorkExperienceList({
  employmentHistories,
}: CandidateWorkExperienceListProps) {
  if (employmentHistories.length === 0) {
    return (
      <p className="text-body-sm text-muted-foreground">
        No work experience listed.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-4">
      {employmentHistories.map((employment) => (
        <li
          key={employment.contactEmploymentHistoryId}
          className="wrap-break-word"
        >
          <p className="text-body-md font-semibold text-foreground">
            {employment.title}
          </p>
          <CandidateWorkExperienceDetails employment={employment} />
        </li>
      ))}
    </ul>
  );
}
