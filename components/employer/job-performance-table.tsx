"use client";

import { ColumnDef } from "@tanstack/react-table";
import type { ReactNode } from "react";

import { CommonTable } from "@/components/common";

import { ApiJobPerformance } from "@/lib/schemas";
import { formatApiDate, isJobVerificationPending } from "@/lib/utils";
import { useTable } from "@/hooks";
import { JobStatusBadge } from "./job-status-badge";

interface JobPerformanceTableProps {
  jobs: ApiJobPerformance[];
  isLoading?: boolean;
  errorMessage?: ReactNode;
  emptyMessage?: ReactNode;
}

const JOB_PERFORMANCE_TABLE_COLUMNS: ColumnDef<ApiJobPerformance>[] = [
  {
    accessorKey: "title",
    header: "Job Title",
    meta: { className: "font-semibold text-foreground" },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <JobStatusBadge
        status={row.original.status}
        isVerificationPending={isJobVerificationPending(row.original)}
      />
    ),
  },
  {
    accessorKey: "totalApplicants",
    header: "Applicants",
    cell: ({ row }) => row.original.totalApplicants.toLocaleString(),
    meta: { className: "text-foreground tabular-nums" },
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
];

export function JobPerformanceTable({
  jobs,
  isLoading,
  errorMessage,
  emptyMessage,
}: JobPerformanceTableProps) {
  const table = useTable(jobs, JOB_PERFORMANCE_TABLE_COLUMNS);

  return (
    <CommonTable
      table={table}
      isLoading={isLoading}
      errorMessage={errorMessage}
      emptyMessage={emptyMessage}
    />
  );
}
