"use client";

import { GraduationCap } from "lucide-react";

import { ProfileRecordsSection } from "@/components/profile";

import type { ApiCandidateEducation } from "@/lib/schemas";
import { getEducationSummary } from "@/lib/utils";
import { CandidateEducationForm } from "./candidate-education-form";

interface CandidateProfileEducationSectionProps {
  educations: ApiCandidateEducation[];
}

export function CandidateProfileEducationSection({
  educations,
}: CandidateProfileEducationSectionProps) {
  return (
    <ProfileRecordsSection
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
