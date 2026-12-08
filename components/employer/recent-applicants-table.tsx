"use client";

import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { useMemo, type ReactNode } from "react";

import { CommonTable } from "@/components/common";
import { Avatar } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import { ApiRecentApplicant } from "@/lib/schemas";
import {
  getEmployerApplicationDetailLink,
  getFullName,
  safeDateFormat,
} from "@/lib/utils";
import { useTable } from "@/hooks";
import { ApplicationStatusBadge } from "./application-status-badge";

interface RecentApplicantsTableProps {
  applicants: ApiRecentApplicant[];
  isLoading?: boolean;
  errorMessage?: ReactNode;
  emptyMessage?: ReactNode;
  /** Hide when every applicant applied to the same job, e.g. on a job's page. */
  showJobColumn?: boolean;
}

const RECENT_APPLICANTS_TABLE_COLUMNS: ColumnDef<ApiRecentApplicant>[] = [
  {
    id: "candidate",
    header: "Candidate",
    cell: ({ row }) => {
      const fullName = getFullName(
        row.original.firstName ?? "",
        row.original.lastName,
      ).trim();

      return (
        <span className="flex items-center gap-3">
          <Avatar name={fullName} size={32} shape="circle" />
          <Link
            href={getEmployerApplicationDetailLink(
              row.original.jobApplicationId,
            )}
            className="font-semibold text-foreground hover:text-primary hover:underline"
          >
            {fullName}
          </Link>
        </span>
      );
    },
  },
  {
    id: "jobTitle",
    header: "Applied For",
    cell: ({ row }) => row.original.job.title,
    meta: { className: "text-foreground" },
  },
  {
    accessorKey: "appliedAt",
    header: "Date",
    cell: ({ row }) => safeDateFormat(row.original.appliedAt, DateFormat.DATE),
    meta: { className: "whitespace-nowrap" },
  },
  {
    accessorKey: "status",
    header: "Stage",
    cell: ({ row }) => <ApplicationStatusBadge status={row.original.status} />,
  },
];

export function RecentApplicantsTable({
  applicants,
  isLoading,
  errorMessage,
  emptyMessage,
  showJobColumn = true,
}: RecentApplicantsTableProps) {
  const columns = useMemo(
    () =>
      showJobColumn
        ? RECENT_APPLICANTS_TABLE_COLUMNS
        : RECENT_APPLICANTS_TABLE_COLUMNS.filter(({ id }) => id !== "jobTitle"),
    [showJobColumn],
  );
  const table = useTable(applicants, columns);

  return (
    <CommonTable
      table={table}
      isLoading={isLoading}
      errorMessage={errorMessage}
      emptyMessage={emptyMessage}
    />
  );
}
