import { Button } from "@/components/ui";

import { BLOG_CATEGORY_FILTER_LIMIT } from "@/lib/constants";
import type { ApiBlogJobCategoryCount } from "@/lib/schemas";
import type { BlogListQueryParams } from "@/lib/types";
import { getBlogListLink } from "@/lib/utils";

interface BlogCategoryFilterProps {
  categories: ApiBlogJobCategoryCount[];
  /** Current list filters, kept when a category is picked. */
  filters: BlogListQueryParams;
}

/** "All" plus the first BLOG_CATEGORY_FILTER_LIMIT categories returned by the API. */
export function BlogCategoryFilter({
  categories,
  filters,
}: BlogCategoryFilterProps) {
  return (
    <nav
      aria-label="Article categories"
      className="flex min-w-0 flex-1 gap-2 overflow-x-auto py-1"
    >
      <Button
        href={getBlogListLink({ ...filters, jobCategoryId: undefined })}
        size="sm"
        variant={filters.jobCategoryId ? "ghost" : "primary"}
        aria-current={filters.jobCategoryId ? undefined : "page"}
        className="shrink-0 rounded-full"
      >
        All
      </Button>
      {categories.slice(0, BLOG_CATEGORY_FILTER_LIMIT).map((category) => {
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
            className="shrink-0 rounded-full"
          >
            {category.name}
          </Button>
        );
      })}
    </nav>
  );
}
