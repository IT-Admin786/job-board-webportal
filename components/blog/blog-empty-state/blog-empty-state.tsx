import { ArrowRight, CloudOff, Newspaper, SearchX } from "lucide-react";

import { Button, Card } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import type { BlogListQueryParams } from "@/lib/types";

interface BlogEmptyStateProps {
  filters: BlogListQueryParams;
  /** The articles request failed, so "nothing published" would be wrong. */
  hasError?: boolean;
}

export function BlogEmptyState({ filters, hasError }: BlogEmptyStateProps) {
  const isFiltered = Boolean(
    filters.search || filters.tagId || filters.jobCategoryId,
  );

  if (hasError) {
    return (
      <div
        className="flex flex-col items-center justify-center gap-3 py-16 text-center"
        role="alert"
      >
        <CloudOff className="size-16 text-gray-200" aria-hidden="true" />
        <h2 className="text-heading-sm font-semibold text-foreground">
          Articles couldn&apos;t be loaded
        </h2>
        <p className="max-w-sm text-body-md text-muted-foreground">
          Something went wrong on our side. Refresh the page or try again in a
          few minutes.
        </p>
      </div>
    );
  }

  if (isFiltered) {
    return (
      <Card
        className="flex flex-col items-center justify-center gap-3 py-16 text-center"
        role="status"
      >
        <SearchX className="size-16 text-gray-200" aria-hidden="true" />
        <h2 className="text-heading-sm font-semibold text-foreground">
          No articles found
        </h2>
        <p className="max-w-sm text-body-md text-muted-foreground">
          {filters.search
            ? `No articles match "${filters.search}". Try a different keyword or clear the filters.`
            : "No articles match these filters yet. Try another category or tag, or clear the filters."}
        </p>
        <Button href={PATHS.BLOG.LIST} variant="secondary" size="sm">
          Clear filters
        </Button>
      </Card>
    );
  }

  return (
    <Card
      className="flex flex-col items-center justify-center gap-3 py-16 text-center"
      role="status"
    >
      <Newspaper className="size-16 text-gray-200" aria-hidden="true" />
      <h2 className="text-heading-sm font-semibold text-foreground">
        No articles published yet
      </h2>
      <p className="max-w-sm text-body-md text-muted-foreground">
        We&apos;re working on career tips, education insights and district news.
        Check back soon.
      </p>
      <Button
        href={PATHS.JOBS.LIST}
        size="sm"
        trailingIcon={<ArrowRight size={14} aria-hidden="true" />}
      >
        Browse Jobs
      </Button>
    </Card>
  );
}
