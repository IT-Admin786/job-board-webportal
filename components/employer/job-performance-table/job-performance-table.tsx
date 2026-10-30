import { JobStatusBadge } from "@/components/employer/job-status-badge";
import { Skeleton } from "@/components/ui";

import { JOB_PERFORMANCE_COLUMNS } from "@/lib/constants";
import { ApiJobPerformance } from "@/lib/schemas";
import { formatApiDate } from "@/lib/utils";

interface JobPerformanceTableProps {
  jobs: ApiJobPerformance[];
  isLoading?: boolean;
  skeletonRowCount?: number;
}

export function JobPerformanceTable({
  jobs,
  isLoading = false,
  skeletonRowCount = 3,
}: JobPerformanceTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-body-sm">
        <thead className="bg-muted">
          <tr>
            {JOB_PERFORMANCE_COLUMNS.map((column) => (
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
                  {JOB_PERFORMANCE_COLUMNS.map((column) => (
                    <td key={column} className="px-6 py-4">
                      <Skeleton className="h-4 w-20" />
                    </td>
                  ))}
                </tr>
              ))
            : jobs.map((job) => (
                <tr
                  key={job.jobId}
                  className="border-t border-border-subtle text-muted-foreground"
                >
                  <td className="px-6 py-4 font-semibold text-foreground">
                    {job.title}
                  </td>
                  <td className="px-6 py-4">
                    <JobStatusBadge status={job.status} />
                  </td>
                  <td className="px-6 py-4 text-foreground tabular-nums">
                    {job.totalApplicants.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {formatApiDate(job.postedOn)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {formatApiDate(job.expiresAt)}
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
