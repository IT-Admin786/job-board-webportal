import {
  Avatar,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui";

import { DateFormat, RECENT_APPLICANTS_COLUMNS } from "@/lib/constants";
import { ApiRecentApplicant } from "@/lib/schemas";
import { getFullName, safeDateFormat } from "@/lib/utils";
import { ApplicationStatusBadge } from "./application-status-badge";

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
    <Table>
      <TableHeader>
        <TableRow className="border-t-0">
          {RECENT_APPLICANTS_COLUMNS.map((column) => (
            <TableHead key={column}>{column}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading
          ? Array.from({ length: skeletonRowCount }, (_, index) => (
              <TableRow key={index}>
                {RECENT_APPLICANTS_COLUMNS.map((column) => (
                  <TableCell key={column}>
                    <Skeleton className="h-4 w-20" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          : applicants.map((applicant) => {
              const fullName = getFullName(
                applicant.firstName ?? "",
                applicant.lastName,
              );

              return (
                <TableRow
                  key={applicant.jobApplicationId}
                  className="text-muted-foreground"
                >
                  <TableCell>
                    <span className="flex items-center gap-3">
                      <Avatar name={fullName} size={32} shape="circle" />
                      <span className="font-semibold text-foreground">
                        {fullName}
                      </span>
                    </span>
                  </TableCell>
                  <TableCell className="text-foreground">
                    {applicant.job.title}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    {safeDateFormat(applicant.appliedAt, DateFormat.DATE)}
                  </TableCell>
                  <TableCell>
                    <ApplicationStatusBadge status={applicant.status} />
                  </TableCell>
                </TableRow>
              );
            })}
      </TableBody>
    </Table>
  );
}
