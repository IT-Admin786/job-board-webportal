import { Button } from "@/components/ui";

import type { ApiBlogJobCategoryCount } from "@/lib/schemas";
import type { BlogListQueryParams } from "@/lib/types";
import { getBlogListLink } from "@/lib/utils";

interface BlogCategoryFilterProps {
  categories: ApiBlogJobCategoryCount[];
  /** Current list filters, kept when a category is picked. */
  filters: BlogListQueryParams;
}

/** "All" plus the categories that have articles (and the selected one, even if empty). */
export function BlogCategoryFilter({
  categories,
  filters,
}: BlogCategoryFilterProps) {
  const visibleCategories = categories.filter(
    (category) =>
      category.blogCount > 0 ||
      category.jobCategoryId === filters.jobCategoryId,
  );

  return (
    <nav
      aria-label="Article categories"
      className="flex flex-1 flex-wrap gap-2"
    >
      <Button
        href={getBlogListLink({ ...filters, jobCategoryId: undefined })}
        size="sm"
        variant={filters.jobCategoryId ? "ghost" : "primary"}
        aria-current={filters.jobCategoryId ? undefined : "page"}
        className="rounded-full"
      >
        All
      </Button>
      {visibleCategories.map((category) => {
        const isSelected = category.jobCategoryId === filters.jobCategoryId;

        return (
          <Button
            key={category.jobCategoryId}
            href={getBlogListLink({
              ...filters,
              jobCategoryId: category.jobCategoryId,
            })}
            size="sm"
            variant={isSelected ? "primary" : "ghost"}
            aria-current={isSelected ? "page" : undefined}
            className="rounded-full"
          >
            {category.name}
          </Button>
        );
      })}
    </nav>
  );
}
