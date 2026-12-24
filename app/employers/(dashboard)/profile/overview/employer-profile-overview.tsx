import { LoadError } from "@/components/common";

import {
  getEmployerProfileOnServer,
  getEmployerRecruitingOverviewOnServer,
} from "@/lib/api";
import { getApiMessage } from "@/lib/utils";
import { EmployerProfileActiveJobsCard } from "./employer-profile-active-jobs-card";
import { EmployerProfileStatsCard } from "./employer-profile-stats-card";
import { EmployerProfileView } from "./employer-profile-view";

export async function EmployerProfileOverview() {
  const [profileResponse, recruitingOverviewResponse] = await Promise.all([
    getEmployerProfileOnServer(),
    getEmployerRecruitingOverviewOnServer(),
  ]);

  if (!profileResponse.success || profileResponse.data === undefined) {
    return (
      <LoadError
        title="Your profile couldn't be loaded"
        message={getApiMessage(profileResponse)}
      />
    );
  }

  return (
    <EmployerProfileView
      profile={profileResponse.data}
      recruitingOverview={
        <>
          <EmployerProfileActiveJobsCard
            response={recruitingOverviewResponse}
          />
          <EmployerProfileStatsCard response={recruitingOverviewResponse} />
        </>
      }
    />
  );
}
