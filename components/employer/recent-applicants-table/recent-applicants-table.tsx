import { ApplicationStatusBadge } from "@/components/employer/application-status-badge";
import { Avatar, Skeleton } from "@/components/ui";

import { DateFormat, RECENT_APPLICANTS_COLUMNS } from "@/lib/constants";
import { ApiRecentApplicant } from "@/lib/schemas";
import { getFullName, safeDateFormat } from "@/lib/utils";

interface RecentApplicantsTableProps {
  applicants: ApiRecentApplicant[];
  isLoading?: boolean;
  skeletonRowCount?: number;
}

export function RecentApplicantsTable({
  applicants,
  isLoading = false,
  skeletonRowCount = 3,
}: RecentApplicantsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-body-sm">
        <thead className="bg-muted">
          <tr>
            {RECENT_APPLICANTS_COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="px-6 py-3 text-left text-label-sm font-semibold whitespace-nowrap text-muted-foreground"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading
            ? Array.from({ length: skeletonRowCount }, (_, index) => (
                <tr key={index} className="border-t border-border-subtle">
                  {RECENT_APPLICANTS_COLUMNS.map((column) => (
                    <td key={column} className="px-6 py-4">
                      <Skeleton className="h-4 w-20" />
                    </td>
                  ))}
                </tr>
              ))
            : applicants.map((applicant) => {
                const fullName = getFullName(
                  applicant.firstName ?? "",
                  applicant.lastName,
                ).trim();

                return (
                  <tr
                    key={applicant.jobApplicationId}
                    className="border-t border-border-subtle text-muted-foreground"
                  >
                    <td className="px-6 py-4">
                      <span className="flex items-center gap-3">
                        <Avatar name={fullName} size={32} shape="circle" />
                        <span className="font-semibold text-foreground">
                          {fullName}
                        </span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-foreground">
                      {applicant.job.title}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {safeDateFormat(applicant.appliedAt, DateFormat.DATE)}
                    </td>
                    <td className="px-6 py-4">
                      <ApplicationStatusBadge status={applicant.status} />
                    </td>
                  </tr>
                );
              })}
        </tbody>
      </table>
    </div>
  );
}
