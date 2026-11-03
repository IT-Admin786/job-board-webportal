"use client";

import { ColumnDef } from "@tanstack/react-table";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { CommonTable } from "@/components/common";
import { Avatar } from "@/components/ui";

import { DateFormat, FALLBACK_VALUE } from "@/lib/constants";
import { ApiApplicant } from "@/lib/schemas";
import {
  getEmployerApplicationDetailLink,
  getFullName,
  pluralize,
  safeDateFormat,
} from "@/lib/utils";
import { useTable } from "@/hooks";
import { ApplicationStatusBadge } from "./application-status-badge";

interface ApplicationsTableProps {
  applications: ApiApplicant[];
  isLoading?: boolean;
  errorMessage?: ReactNode;
  emptyMessage?: ReactNode;
}

const getApplicantName = (application: ApiApplicant) =>
  getFullName(application.firstName ?? "", application.lastName).trim();

const APPLICATIONS_TABLE_COLUMNS: ColumnDef<ApiApplicant>[] = [
  {
    id: "candidate",
    header: "Candidate",
    cell: ({ row }) => {
      const fullName = getApplicantName(row.original);
      const location = [row.original.city, row.original.state]
        .filter(Boolean)
        .join(", ");

      return (
        <span className="flex items-center gap-3">
          <Avatar name={fullName} size={32} shape="circle" />
          <span className="flex flex-col">
            <span className="font-semibold text-foreground">{fullName}</span>
            {location && <span className="text-caption">{location}</span>}
          </span>
        </span>
      );
    },
  },
  {
    id: "jobTitle",
    header: "Job Applied For",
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
    accessorKey: "yearsOfExperience",
    header: "Experience",
    cell: ({ row }) => {
      const { yearsOfExperience } = row.original;

      return yearsOfExperience == null
        ? FALLBACK_VALUE
        : pluralize({
            length: yearsOfExperience,
            singular: "yr",
            plural: "yrs",
            showCount: true,
          });
    },
    meta: { className: "whitespace-nowrap" },
  },
  {
    accessorKey: "status",
    header: "Stage",
    cell: ({ row }) => <ApplicationStatusBadge status={row.original.status} />,
  },
  {
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <Link
        href={getEmployerApplicationDetailLink(row.original.jobApplicationId)}
        className="inline-flex items-center gap-1 font-medium whitespace-nowrap text-primary hover:underline"
        aria-label={`View ${getApplicantName(row.original)}'s application`}
      >
        View
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    ),
  },
];

export function ApplicationsTable({
  applications,
  isLoading,
  errorMessage,
  emptyMessage,
}: ApplicationsTableProps) {
  const table = useTable(applications, APPLICATIONS_TABLE_COLUMNS);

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
