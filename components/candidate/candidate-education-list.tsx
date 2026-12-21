import { ApiApplicantEducation } from "@/lib/schemas";
import { getEducationSummary } from "@/lib/utils";

interface CandidateEducationListProps {
  educations: ApiApplicantEducation[];
}

export function CandidateEducationList({
  educations,
}: CandidateEducationListProps) {
  if (educations.length === 0) {
    return (
      <p className="text-body-sm text-muted-foreground">No education listed.</p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {educations.map((education) => (
        <li key={education.contactEducationId} className="wrap-break-word">
          <p className="text-body-md font-semibold text-foreground">
            {education.nameOfSchool}
          </p>
          <p className="text-body-sm text-muted-foreground">
            {getEducationSummary(education)}
          </p>
        </li>
      ))}
    </ul>
  );
}
