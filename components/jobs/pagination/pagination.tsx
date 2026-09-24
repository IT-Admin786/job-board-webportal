"use client";

import { Ellipsis } from "lucide-react";

import { Button } from "@/components/ui";

import { PAGINATION_ELLIPSIS } from "@/lib/constants";
import { cn, getPaginationRange } from "@/lib/utils";
import { paginationItemVariants } from "./pagination-variants";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange?: (_page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) {
  const range = getPaginationRange(currentPage, totalPages);
  return (
    <nav
      className={cn("flex items-center justify-center gap-2", className)}
      aria-label="Pagination"
    >
      <Button
        type="button"
        className={paginationItemVariants()}
        disabled={currentPage <= 1}
        onClick={() => onPageChange?.(currentPage - 1)}
        variant="link"
      >
        Previous
      </Button>

      {range.map((page, index) =>
        page === PAGINATION_ELLIPSIS ? (
          <span
            key={`${PAGINATION_ELLIPSIS}-${index}`}
            className="inline-flex min-h-control-md min-w-control-md items-center justify-center text-text-tertiary"
          >
            <Ellipsis aria-hidden="true" />
            <span className="sr-only">More pages</span>
          </span>
        ) : (
          <Button
            key={page}
            type="button"
            className={paginationItemVariants({
              current: page === currentPage,
            })}
            aria-current={page === currentPage ? "page" : undefined}
            aria-label={`Page ${page}`}
            onClick={() => onPageChange?.(page)}
            variant="link"
          >
            {page}
          </Button>
        ),
      )}

      <Button
        type="button"
        className={paginationItemVariants()}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange?.(currentPage + 1)}
        variant="link"
      >
        Next
      </Button>
    </nav>
  );
}
