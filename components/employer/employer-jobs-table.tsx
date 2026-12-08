"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { useMemo, type ReactNode } from "react";

import { ActionMenu, CommonTable, InfoTooltip } from "@/components/common";

import { JOB_VERIFICATION_PENDING_REASON } from "@/lib/constants";
import { ApiJobPerformance } from "@/lib/schemas";
import { ActionOption } from "@/lib/types";
import {
  formatApiDate,
  getEmployerJobApplicationsLink,
  isJobVerificationPending,
} from "@/lib/utils";
import { useTable } from "@/hooks";
import { JobStatusBadge } from "./job-status-badge";

interface EmployerJobsTableProps {
  jobs: ApiJobPerformance[];
  getActions: (job: ApiJobPerformance) => ActionOption[];
  isLoading?: boolean;
  errorMessage?: ReactNode;
  emptyMessage?: ReactNode;
}

export function EmployerJobsTable({
  jobs,
  getActions,
  isLoading,
  errorMessage,
  emptyMessage,
}: EmployerJobsTableProps) {
  const columns = useMemo<ColumnDef<ApiJobPerformance>[]>(
    () => [
      {
        accessorKey: "title",
        header: "Job Title",
        meta: { className: "font-semibold text-foreground" },
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => {
          const isVerificationPending = isJobVerificationPending(row.original);

          return (
            <div className="flex items-center gap-1">
              <JobStatusBadge
                status={row.original.status}
                isVerificationPending={isVerificationPending}
              />
              {isVerificationPending && (
                <InfoTooltip
                  content={JOB_VERIFICATION_PENDING_REASON}
                  ariaLabel="Why is verification pending?"
                />
              )}
            </div>
          );
        },
      },
      {
        accessorKey: "totalApplicants",
        header: "Applicants",
        cell: ({ row }) => (
          <Link
            href={getEmployerJobApplicationsLink(row.original.jobId)}
            className="font-medium text-primary tabular-nums hover:underline"
            aria-label={`View applicants for ${row.original.title}`}
          >
            {row.original.totalApplicants.toLocaleString()}
          </Link>
        ),
      },
      {
        accessorKey: "postedOn",
        header: "Posted",
        cell: ({ row }) => formatApiDate(row.original.postedOn),
        meta: { className: "whitespace-nowrap" },
      },
      {
        accessorKey: "expiresAt",
        header: "Expires",
        cell: ({ row }) => formatApiDate(row.original.expiresAt),
        meta: { className: "whitespace-nowrap" },
      },
      {
        id: "actions",
        header: () => <span className="sr-only">Actions</span>,
        cell: ({ row }) => (
          <ActionMenu
            options={getActions(row.original)}
            ariaLabel={`Actions for ${row.original.title}`}
          />
        ),
        meta: { className: "text-right" },
      },
    ],
    [getActions],
  );

  const table = useTable(jobs, columns);

  return (
    <CommonTable
      table={table}
      isLoading={isLoading}
      skeletonRowCount={5}
      errorMessage={errorMessage}
      emptyMessage={emptyMessage}
      headClassName="uppercase"
    />
  );
}
