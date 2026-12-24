import { ProfileSectionCard } from "@/components/profile";

import type { ApiEmployerRecruitingOverview } from "@/lib/schemas";
import { getApiMessage } from "@/lib/utils";
import { EmployerProfileLoadError } from "./employer-profile-load-error";

interface EmployerProfileStatsCardProps {
  response: ApiResponse<ApiEmployerRecruitingOverview>;
}

export function EmployerProfileStatsCard({
  response,
}: EmployerProfileStatsCardProps) {
  const stats = response.data?.stats;

  const renderContent = () => {
    if (!response.success || stats === undefined) {
      return (
        <EmployerProfileLoadError
          title="Your recruiting stats couldn't be loaded."
          message={getApiMessage(response)}
        />
      );
    }

    const tiles = [
      { label: "Active Jobs", value: stats.activeJobs },
      { label: "Total Applications", value: stats.totalApplicants },
      { label: "Positions Filled", value: stats.positionsFilled },
    ];

    return (
      <dl className="grid gap-4 sm:grid-cols-3">
        {tiles.map(({ label, value }) => (
          <div
            key={label}
            className="flex flex-col gap-1 rounded-lg bg-muted p-4"
          >
            <dt className="text-caption text-muted-foreground">{label}</dt>
            <dd className="text-heading-lg font-semibold text-foreground">
              {value.toLocaleString("en-US")}
            </dd>
          </div>
        ))}
      </dl>
    );
  };

  return (
    <ProfileSectionCard title="Recruiting Activity & Stats">
      {renderContent()}
    </ProfileSectionCard>
  );
}
