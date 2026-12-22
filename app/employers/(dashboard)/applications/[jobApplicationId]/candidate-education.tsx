import { CandidateEducationList } from "@/components/candidate";

import { ApiApplicantEducation } from "@/lib/schemas";
import { CandidateSectionCard } from "./candidate-section-card";

interface CandidateEducationProps {
  educations: ApiApplicantEducation[];
}

export function CandidateEducation({ educations }: CandidateEducationProps) {
  return (
    <CandidateSectionCard title="Education">
      <CandidateEducationList educations={educations} />
    </CandidateSectionCard>
  );
}
