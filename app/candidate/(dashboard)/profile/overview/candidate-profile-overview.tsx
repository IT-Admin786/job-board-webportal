import { LoadError } from "@/components/common";

import type { ApiCandidateProfile } from "@/lib/schemas";
import {
  getApiMessage,
  getCandidateBasicInformationFacts,
  getCandidateLocationLabel,
  getCandidateProfileFormValues,
  getFullName,
} from "@/lib/utils";
import { CandidateProfileCertificationsSection } from "./candidate-profile-certifications-section";
import { CandidateProfileEducationSection } from "./candidate-profile-education-section";
import { CandidateProfileExperienceSection } from "./candidate-profile-experience-section";
import { CandidateProfileView } from "./candidate-profile-view";

interface CandidateProfileOverviewProps {
  profilePromise: Promise<ApiResponse<ApiCandidateProfile>>;
}

export async function CandidateProfileOverview({
  profilePromise,
}: CandidateProfileOverviewProps) {
  const response = await profilePromise;
  const profile = response.data;

  if (!response.success || profile === undefined) {
    return (
      <LoadError
        title="Your profile couldn't be loaded"
        message={getApiMessage(response)}
      />
    );
  }

  return (
    <CandidateProfileView
      contactId={profile.contactId}
      documents={profile.documents ?? []}
      fullName={getFullName(profile.firstName, profile.lastName).trim()}
      profileUrl={profile.profileUrl ?? undefined}
      email={profile.emails?.at(0)?.email}
      location={getCandidateLocationLabel(profile)}
      completionPercent={profile.profileCompletion.percentage}
      formValues={getCandidateProfileFormValues(profile)}
      basicInformationFacts={getCandidateBasicInformationFacts(profile)}
    >
      <CandidateProfileExperienceSection
        experiences={profile.employmentHistories ?? []}
      />
      <CandidateProfileEducationSection educations={profile.educations ?? []} />
      <CandidateProfileCertificationsSection
        certifications={profile.certifications ?? []}
      />
    </CandidateProfileView>
  );
}
