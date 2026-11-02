import { ArrowRight } from "lucide-react";
import Link from "next/link";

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

import {
  APPLICATIONS_COLUMNS,
  DateFormat,
  FALLBACK_VALUE,
} from "@/lib/constants";
import { ApiApplicant } from "@/lib/schemas";
import {
  getEmployerApplicationDetailLink,
  getFullName,
  pluralize,
  safeDateFormat,
} from "@/lib/utils";
import { ApplicationStatusBadge } from "./application-status-badge";

interface ApplicationsTableProps {
  applications: ApiApplicant[];
  isLoading?: boolean;
  skeletonRowCount?: number;
}

export function ApplicationsTable({
  applications,
  isLoading = false,
  skeletonRowCount = 5,
}: ApplicationsTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-t-0">
          {APPLICATIONS_COLUMNS.map((column) => (
            <TableHead key={column} className="uppercase">
              {column}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {isLoading
          ? Array.from({ length: skeletonRowCount }, (_, index) => (
              <TableRow key={index}>
                {APPLICATIONS_COLUMNS.map((column) => (
                  <TableCell key={column} className="py-5">
                    <Skeleton className="h-4 w-20" />
                  </TableCell>
                ))}
              </TableRow>
            ))
          : applications.map((application) => {
              const fullName = getFullName(
                application.firstName ?? "",
                application.lastName,
              ).trim();
              const location = [application.city, application.state]
                .filter(Boolean)
                .join(", ");

              return (
                <TableRow
                  key={application.jobApplicationId}
                  className="text-muted-foreground"
                >
                  <TableCell>
                    <span className="flex items-center gap-3">
                      <Avatar name={fullName} size={32} shape="circle" />
                      <span className="flex flex-col">
                        <span className="font-semibold text-foreground">
                          {fullName}
                        </span>
                        {location && (
                          <span className="text-caption">{location}</span>
                        )}
                      </span>
                    </span>
                  </TableCell>
                  <TableCell className="text-foreground">
                    {application.job.title}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    {safeDateFormat(application.appliedAt, DateFormat.DATE)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap">
                    {application.yearsOfExperience == null
                      ? FALLBACK_VALUE
                      : pluralize({
                          length: application.yearsOfExperience,
                          singular: "yr",
                          plural: "yrs",
                          showCount: true,
                        })}
                  </TableCell>
                  <TableCell>
                    <ApplicationStatusBadge status={application.status} />
                  </TableCell>
                  <TableCell>
                    <Link
                      href={getEmployerApplicationDetailLink(
                        application.jobApplicationId,
                      )}
                      className="inline-flex items-center gap-1 font-medium whitespace-nowrap text-primary hover:underline"
                      aria-label={`View ${fullName}'s application`}
                    >
                      View
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </TableCell>
                </TableRow>
              );
            })}
      </TableBody>
    </Table>
  );
}
