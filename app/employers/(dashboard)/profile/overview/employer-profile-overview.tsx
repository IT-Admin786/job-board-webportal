import { Card } from "@/components/ui";

import {
  getEmployerProfileOnServer,
  getEmployerRecruitingOverviewOnServer,
} from "@/lib/api";
import { getApiMessage } from "@/lib/utils";
import { EmployerProfileActiveJobsCard } from "./employer-profile-active-jobs-card";
import { EmployerProfileLoadError } from "./employer-profile-load-error";
import { EmployerProfileStatsCard } from "./employer-profile-stats-card";
import { EmployerProfileView } from "./employer-profile-view";

export async function EmployerProfileOverview() {
  const [profileResponse, recruitingOverviewResponse] = await Promise.all([
    getEmployerProfileOnServer(),
    getEmployerRecruitingOverviewOnServer(),
  ]);

  if (!profileResponse.success || profileResponse.data === undefined) {
    return (
      <Card padded="md">
        <EmployerProfileLoadError
          title="Your profile couldn't be loaded."
          message={getApiMessage(profileResponse)}
        />
      </Card>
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
