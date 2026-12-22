import { CandidateWorkExperienceList } from "@/components/candidate";

import { ApiApplicantEmploymentHistory } from "@/lib/schemas";
import { CandidateSectionCard } from "./candidate-section-card";

interface CandidateWorkExperienceProps {
  employmentHistories: ApiApplicantEmploymentHistory[];
}

export function CandidateWorkExperience({
  employmentHistories,
}: CandidateWorkExperienceProps) {
  return (
    <CandidateSectionCard title="Work Experience">
      <CandidateWorkExperienceList employmentHistories={employmentHistories} />
    </CandidateSectionCard>
  );
}
