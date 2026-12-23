"use client";

import { Briefcase } from "lucide-react";

import { CandidateWorkExperienceDetails } from "@/components/candidate";

import type { ApiApplicantEmploymentHistory } from "@/lib/schemas";
import { CandidateExperienceForm } from "./candidate-experience-form";
import { CandidateProfileRecordsSection } from "./candidate-profile-records-section";

interface CandidateProfileExperienceSectionProps {
  experiences: ApiApplicantEmploymentHistory[];
}

export function CandidateProfileExperienceSection({
  experiences,
}: CandidateProfileExperienceSectionProps) {
  return (
    <CandidateProfileRecordsSection
      title="Work Experience"
      recordName="work experience"
      emptyState={{
        icon: Briefcase,
        description:
          "Add the schools and roles you've worked in to showcase your career.",
        actionLabel: "Add Experience",
      }}
      records={experiences}
      getRecordId={({ contactEmploymentHistoryId }) =>
        contactEmploymentHistoryId
      }
      getRecordTitle={({ title }) => title}
      renderRecordDetails={(experience) => (
        <CandidateWorkExperienceDetails employment={experience} />
      )}
      renderForm={(experience, formProps) => (
        <CandidateExperienceForm experience={experience} {...formProps} />
      )}
    />
  );
}
