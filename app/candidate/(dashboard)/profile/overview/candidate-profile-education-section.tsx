"use client";

import { GraduationCap } from "lucide-react";

import type { ApiCandidateEducation } from "@/lib/schemas";
import { getEducationSummary } from "@/lib/utils";
import { CandidateEducationForm } from "./candidate-education-form";
import { CandidateProfileRecordsSection } from "./candidate-profile-records-section";

interface CandidateProfileEducationSectionProps {
  educations: ApiCandidateEducation[];
}

export function CandidateProfileEducationSection({
  educations,
}: CandidateProfileEducationSectionProps) {
  return (
    <CandidateProfileRecordsSection
      title="Education"
      recordName="education"
      emptyState={{
        icon: GraduationCap,
        description:
          "Add your degrees and schools to highlight your qualifications.",
        actionLabel: "Add Education",
      }}
      records={educations}
      getRecordId={({ contactEducationId }) => contactEducationId}
      getRecordTitle={({ nameOfSchool }) => nameOfSchool}
      renderRecordDetails={(education) => (
        <p className="text-body-sm text-muted-foreground">
          {getEducationSummary(education)}
        </p>
      )}
      renderForm={(education, formProps) => (
        <CandidateEducationForm education={education} {...formProps} />
      )}
    />
  );
}
