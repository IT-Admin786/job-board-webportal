import Link from "next/link";

import { Badge, Button, Card, CardTitle, Input } from "@/components/ui";

import type { ApiBlogJobCategoryCount, ApiBlogTag } from "@/lib/schemas";
import type { BlogListQueryParams } from "@/lib/types";
import { cn, getBlogListLink, getCategoriesWithBlogs } from "@/lib/utils";

interface BlogSidebarProps {
  categories: ApiBlogJobCategoryCount[];
  tags: ApiBlogTag[];
  /** Current list filters, kept when a category or tag is picked. */
  filters: BlogListQueryParams;
}

export function BlogSidebar({ categories, tags, filters }: BlogSidebarProps) {
  const visibleCategories = getCategoriesWithBlogs(
    categories,
    filters.jobCategoryId,
  );

  return (
    <aside className="flex flex-col gap-6" aria-label="Blog sidebar">
      {visibleCategories.length > 0 && (
        <Card padded="sm" className="flex flex-col gap-3">
          <CardTitle className="border-b border-border pb-3 text-body-md">
            Browse Categories
          </CardTitle>
          <ul className="flex flex-col gap-2" role="list">
            {visibleCategories.map((category) => {
              const isSelected =
                category.jobCategoryId === filters.jobCategoryId;

              return (
                <li
                  key={category.jobCategoryId}
                  className="flex items-center justify-between gap-2 text-body-md"
                >
                  <Link
                    href={getBlogListLink({
                      ...filters,
                      jobCategoryId: isSelected
                        ? undefined
                        : category.jobCategoryId,
                    })}
                    aria-current={isSelected ? "page" : undefined}
                    className={cn(
                      "hover:text-foreground",
                      isSelected
                        ? "font-semibold text-primary"
                        : "text-muted-foreground",
                    )}
                  >
                    {category.name}
                  </Link>
                  <span className="text-caption text-muted-foreground tabular-nums">
                    {category.blogCount}
                  </span>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      {tags.length > 0 && (
        <Card padded="sm" className="flex flex-col gap-3">
          <CardTitle className="border-b border-border pb-3 text-body-md">
            Popular Tags
          </CardTitle>
          <ul className="flex flex-wrap gap-2" role="list">
            {tags.map((tag) => {
              const isSelected = tag.tagId === filters.tagId;

              return (
                <li key={tag.tagId}>
                  <Link
                    href={getBlogListLink({
                      ...filters,
                      tagId: isSelected ? undefined : tag.tagId,
                    })}
                    aria-current={isSelected ? "page" : undefined}
                    aria-label={
                      isSelected
                        ? `Remove tag filter: ${tag.name}`
                        : `Show articles tagged ${tag.name}`
                    }
                  >
                    <Badge tone={isSelected ? "primary" : "neutral"}>
                      #{tag.name}
                    </Badge>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      <Card padded="sm" tone="primary" className="flex flex-col gap-3">
        <CardTitle className="text-body-md text-primary-foreground">
          Stay Updated
        </CardTitle>
        <p className="text-caption text-primary-foreground/80">
          Get the latest job tips and education news in your inbox.
        </p>
        <Input
          type="email"
          placeholder="Your email address"
          aria-label="Email address"
        />
        <Button variant="secondary" fullWidth disabled>
          Subscribe (Comming soon..)
        </Button>
      </Card>
    </aside>
  );
}
