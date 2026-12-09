import { parseISO } from "date-fns";

import { DateFormat } from "@/lib/constants";
import { ApiApplicantEducation } from "@/lib/schemas";
import { safeDateFormat } from "@/lib/utils";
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
                    : education.graduationDate &&
                      safeDateFormat(
                        parseISO(education.graduationDate),
                        DateFormat.MONTH_YEAR,
                        null,
                      ),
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
