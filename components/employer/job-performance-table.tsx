import {
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";

import { JOB_PERFORMANCE_COLUMNS } from "@/lib/constants";
import { ApiJobPerformance } from "@/lib/schemas";
import { formatApiDate } from "@/lib/utils";
import { JobStatusBadge } from "./job-status-badge";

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
    <Table>
      <TableHeader>
        <TableRow className="border-t-0">
          {JOB_PERFORMANCE_COLUMNS.map((column) => (
            <TableHead key={column}>{column}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading
          ? Array.from({ length: skeletonRowCount }, (_, index) => (
              <TableRow key={index}>
                {JOB_PERFORMANCE_COLUMNS.map((column) => (
                  <TableCell key={column}>
                    <Skeleton className="h-4 w-20" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          : jobs.map((job) => (
              <TableRow key={job.jobId} className="text-muted-foreground">
                <TableCell className="font-semibold text-foreground">
                  {job.title}
                </TableCell>
                <TableCell>
                  <JobStatusBadge status={job.status} />
                </TableCell>
                <TableCell className="text-foreground tabular-nums">
                  {job.totalApplicants.toLocaleString()}
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {formatApiDate(job.postedOn)}
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {formatApiDate(job.expiresAt)}
                </TableCell>
              </TableRow>
            ))}
      </TableBody>
    </Table>
  );
}
