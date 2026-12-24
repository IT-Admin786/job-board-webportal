"use client";

import { Briefcase } from "lucide-react";

import { CandidateWorkExperienceDetails } from "@/components/candidate";
import {
  ProfileExperienceForm,
  ProfileRecordsSection,
} from "@/components/profile";

import type { ApiApplicantEmploymentHistory } from "@/lib/schemas";

interface EmployerProfileBackgroundSectionProps {
  experiences: ApiApplicantEmploymentHistory[];
}

export function EmployerProfileBackgroundSection({
  experiences,
}: EmployerProfileBackgroundSectionProps) {
  return (
    <ProfileRecordsSection
      title="Professional Background"
      recordName="background"
      emptyState={{
        icon: Briefcase,
        description:
          "Add the schools and roles you've worked in, so candidates know who they'll work with.",
        actionLabel: "Add Background",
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
