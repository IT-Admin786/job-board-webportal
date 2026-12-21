import { Target } from "lucide-react";

import { PROFILE_SECTION_NOT_AVAILABLE_MESSAGE } from "@/lib/constants";
import type { ApiCandidateProfile } from "@/lib/schemas";
import { ContactDocumentTypeEnum } from "@/lib/types";
import {
  getApiMessage,
  getCandidateBasicInformationFacts,
  getCandidateLocationLabel,
  getCandidateProfileFormValues,
  getFullName,
} from "@/lib/utils";
import { CandidateProfileCertificationsSection } from "./candidate-profile-certifications-section";
import { CandidateProfileEducationSection } from "./candidate-profile-education-section";
import { CandidateProfileEmptyState } from "./candidate-profile-empty-state";
import { CandidateProfileExperienceSection } from "./candidate-profile-experience-section";
import { CandidateProfileLoadError } from "./candidate-profile-load-error";
import { CandidateProfileResumeCard } from "./candidate-profile-resume-card";
import { CandidateProfileSectionCard } from "./candidate-profile-section-card";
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
    return <CandidateProfileLoadError message={getApiMessage(response)} />;
  }

  const resumes = (profile.documents ?? []).filter(
    ({ type }) => type === ContactDocumentTypeEnum.RESUME,
  );
  const resume = resumes.find(({ isPrimary }) => isPrimary) ?? resumes.at(0);

  return (
    <CandidateProfileView
      fullName={getFullName(profile.firstName, profile.lastName).trim()}
      profileUrl={profile.profileUrl ?? undefined}
      email={profile.emails?.at(0)?.email}
      location={getCandidateLocationLabel(profile)}
      completionPercent={profile.profileCompletion.percentage}
      formValues={getCandidateProfileFormValues(profile)}
      basicInformationFacts={getCandidateBasicInformationFacts(profile)}
      resumeCard={<CandidateProfileResumeCard resume={resume} />}
    >
      <CandidateProfileExperienceSection
        experiences={profile.employmentHistories ?? []}
      />
      <CandidateProfileEducationSection educations={profile.educations ?? []} />
      <CandidateProfileCertificationsSection
        certifications={profile.certifications ?? []}
      />
      <CandidateProfileSectionCard title="Job Preferences">
        <CandidateProfileEmptyState
          icon={Target}
          title="No job preferences set yet"
          description={PROFILE_SECTION_NOT_AVAILABLE_MESSAGE}
        />
      </CandidateProfileSectionCard>
    </CandidateProfileView>
  );
}
