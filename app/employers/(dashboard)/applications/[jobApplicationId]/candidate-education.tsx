import { CandidateSectionCard } from "./candidate-section-card";

export function CandidateEducation() {
  return (
    <CandidateSectionCard title="Education" isCollapsibleOnMobile>
      <p className="text-body-sm text-muted-foreground">
        Education history isn&apos;t available yet.
      </p>
    </CandidateSectionCard>
  );
}
