"use client";

import { Briefcase } from "lucide-react";

import { CandidateWorkExperienceDetails } from "@/components/candidate";
import {
  ProfileExperienceForm,
  ProfileRecordsSection,
} from "@/components/profile";

import type { ApiApplicantEmploymentHistory } from "@/lib/schemas";

interface CandidateProfileExperienceSectionProps {
  experiences: ApiApplicantEmploymentHistory[];
}

export function CandidateProfileExperienceSection({
  experiences,
}: CandidateProfileExperienceSectionProps) {
  return (
    <ProfileRecordsSection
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
        <ProfileExperienceForm experience={experience} {...formProps} />
      )}
    />
  );
}
