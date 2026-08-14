import { cn } from "@/lib/utils";
import { paginationItemVariants } from "./pagination-variants";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  /** Explicit page items with ellipsis markers, computed by the caller. */
  pages: Array<number | "ellipsis">;
  onPageChange?: (_page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  pages,
  onPageChange,
  className,
}: PaginationProps) {
  return (
    <nav
      className={cn("flex items-center justify-center gap-2", className)}
      aria-label="Pagination"
    >
      <button
        type="button"
        className={paginationItemVariants()}
        disabled={currentPage <= 1}
        onClick={() => onPageChange?.(currentPage - 1)}
      >
        Previous
      </button>

      {pages.map((page, index) =>
        page === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            className="inline-flex min-w-control-md items-center justify-center text-text-tertiary"
            aria-hidden="true"
          >
            …
          </span>
        ) : (
          <button
            key={page}
            type="button"
            className={paginationItemVariants({ current: page === currentPage })}
            aria-current={page === currentPage ? "page" : undefined}
            aria-label={`Page ${page}`}
            onClick={() => onPageChange?.(page)}
          >
            {page}
          </button>
        ),
      )}

      <button
        type="button"
        className={paginationItemVariants()}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange?.(currentPage + 1)}
      >
        Next
      </button>
    </nav>
  );
}
