import { CandidateSectionCard } from "./candidate-section-card";

export function CandidateSkills() {
  return (
    <CandidateSectionCard title="Skills" isCollapsibleOnMobile>
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-body-sm font-medium text-foreground">
            Required skills
          </p>
          <p className="text-body-sm text-muted-foreground">
            This job doesn&apos;t list required skills.
          </p>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-body-sm font-medium text-foreground">
            Preferred skills
          </p>
          <p className="text-body-sm text-muted-foreground">
            This job doesn&apos;t list preferred skills.
          </p>
        </div>
      </div>
    </CandidateSectionCard>
  );
}
