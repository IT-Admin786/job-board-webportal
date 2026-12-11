"use client";

import { Pagination } from "@/components/jobs";
import {
  SchoolCard,
  SchoolCardSkeleton,
  SchoolEmptyState,
} from "@/components/schools";
import { Card } from "@/components/ui";

import { SCHOOL_PAGE_LIMIT } from "@/lib/constants";
import type { ApiSchoolPublic } from "@/lib/schemas";
import { cn } from "@/lib/utils";

interface SchoolResultsProps {
  schools: ApiSchoolPublic[];
  total: number;
  page: number;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  onPageChange: (page: number) => void;
  onClearFilters: () => void;
}

export function SchoolResults({
  schools,
  total,
  page,
  isLoading,
  isFetching,
  isError,
  onPageChange,
  onClearFilters,
}: SchoolResultsProps) {
  if (isLoading) {
    return (
      <ul
        className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
        aria-label="Loading schools"
      >
        {Array.from({ length: SCHOOL_PAGE_LIMIT }, (_, index) => (
          <li key={index}>
            <SchoolCardSkeleton />
          </li>
        ))}
      </ul>
    );
  }

  if (isError) {
    return (
      <Card as="div" role="alert" align="center" className="gap-1 py-16">
        <p className="text-body-md font-semibold text-foreground">
          Schools couldn&apos;t be loaded.
        </p>
        <p className="text-body-sm text-muted-foreground">
          Refresh the page to try again.
        </p>
      </Card>
    );
  }

  if (schools.length === 0) {
    return <SchoolEmptyState onClearFilters={onClearFilters} />;
  }

  const totalPages = Math.ceil(total / SCHOOL_PAGE_LIMIT);

  return (
    <>
      <ul
        className={cn(
          "grid grid-cols-1 gap-4 transition-opacity md:grid-cols-2 xl:grid-cols-3",
          isFetching && "opacity-60",
        )}
        aria-busy={isFetching}
        role="list"
      >
        {schools.map((school) => (
          <li key={school.schoolId}>
            <SchoolCard school={school} />
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </>
  );
}
