"use client";

import { Pagination } from "@/components/jobs";

import { useQueryParams } from "@/hooks";

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
}

export function BlogPagination({
  currentPage,
  totalPages,
}: BlogPaginationProps) {
  const { setParams } = useQueryParams<{ page: number }>();

  return (
    <Pagination
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={(page) => setParams({ page })}
    />
  );
}
