import { CandidateSectionCard } from "./candidate-section-card";

export function CandidateWorkExperience() {
  return (
    <CandidateSectionCard title="Work Experience" isCollapsibleOnMobile>
      <p className="text-body-sm text-muted-foreground">
        No work experience provided.
      </p>
    </CandidateSectionCard>
  );
}
