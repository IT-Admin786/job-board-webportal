"use client";

import { CommonSelect } from "@/components/common";

import { BLOG_DEFAULT_SORT, BLOG_SORT_OPTIONS } from "@/lib/constants";
import { isBlogSortBy } from "@/lib/utils";
import { useQueryParams } from "@/hooks";

export function BlogSortFilter() {
  const { searchParams, setParams } = useQueryParams<{
    sortBy: string;
    page: number;
  }>();
  const sortByParam = searchParams.get("sortBy");
  const selectedSort = isBlogSortBy(sortByParam)
    ? sortByParam
    : BLOG_DEFAULT_SORT;

  return (
    <div className="flex shrink-0 items-center gap-2 text-body-md text-muted-foreground">
      <span id="blog-sort-label" className="whitespace-nowrap">
        Sort by:
      </span>
      <CommonSelect
        aria-labelledby="blog-sort-label"
        options={BLOG_SORT_OPTIONS}
        value={selectedSort}
        onValueChange={(value) => {
          if (value !== selectedSort) {
            setParams({ sortBy: value, page: 1 });
          }
        }}
      />
    </div>
  );
}
