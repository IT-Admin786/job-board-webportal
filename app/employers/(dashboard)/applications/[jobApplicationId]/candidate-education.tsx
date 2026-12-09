import { ApiApplicantEducation } from "@/lib/schemas";
import { formatMonthYear } from "@/lib/utils";
import { CandidateSectionCard } from "./candidate-section-card";

interface CandidateEducationProps {
  educations?: ApiApplicantEducation[] | null;
}

export function CandidateEducation({ educations }: CandidateEducationProps) {
  return (
    <CandidateSectionCard title="Education">
      {!educations ? (
        <p className="text-body-sm text-muted-foreground">
          Education history isn&apos;t available yet.
        </p>
      ) : educations.length === 0 ? (
        <p className="text-body-sm text-muted-foreground">
          No education listed.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {educations.map((education) => (
            <li key={education.jobEducationId} className="wrap-break-word">
              <p className="text-body-md font-semibold text-foreground">
                {education.nameOfSchool}
              </p>
              <p className="text-body-sm text-muted-foreground">
                {[
                  education.degree || education.educationLevel,
                  education.gpa && `GPA ${education.gpa}`,
                  education.state,
                  education.isCurrentlyPersuing === true
                    ? "Currently enrolled"
                    : formatMonthYear(education.graduationDate),
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      )}
    </CandidateSectionCard>
  );
}
