import type { Metadata } from "next";

import {
  BlogArticleCard,
  BlogCategoryFilter,
  BlogEmptyState,
  BlogPagination,
  BlogSearchInput,
  BlogSidebar,
  BlogSortFilter,
} from "@/components/blog";
import { Card } from "@/components/ui";

import { getBlogs } from "@/lib/api";
import { BLOG_DEFAULT_SORT, BLOG_PAGE_LIMIT } from "@/lib/constants";
import { uuidSchema } from "@/lib/schemas";
import type { BlogListQueryParams } from "@/lib/types";
import { getPopularTags, isBlogSortBy } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blogs & News",
  description:
    "Career tips, education insights, and district news for job seekers and employers.",
};

interface BlogListingPageProps {
  searchParams: Promise<{
    page?: string;
    search?: string;
    sortBy?: string;
    tagId?: string;
    jobCategoryId?: string;
  }>;
}

export default async function BlogListingPage({
  searchParams,
}: BlogListingPageProps) {
  const { page, search, sortBy, tagId, jobCategoryId } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);
  const filters: BlogListQueryParams = {
    search: search || undefined,
    sortBy: isBlogSortBy(sortBy) ? sortBy : BLOG_DEFAULT_SORT,
    tagId: uuidSchema().safeParse(tagId).success ? tagId : undefined,
    jobCategoryId: uuidSchema().safeParse(jobCategoryId).success
      ? jobCategoryId
      : undefined,
  };

  const {
    success,
    data: blogs = [],
    total = 0,
    jobCategoryCounts,
  } = await getBlogs({
    ...filters,
    page: String(currentPage),
    limit: String(BLOG_PAGE_LIMIT),
  });
  const tags = getPopularTags(blogs);

  const totalPages = Math.ceil(total / BLOG_PAGE_LIMIT);
  const firstShown = (currentPage - 1) * BLOG_PAGE_LIMIT + 1;
  const lastShown = firstShown + blogs.length - 1;

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="muted"
        layout="banner"
        aria-label="Search articles"
      >
        <div className="mx-auto flex max-w-lg flex-col items-center gap-3 text-center">
          <p className="text-label-sm font-semibold uppercase text-primary">
            Resources &amp; Insights
          </p>
          <h1 className="text-heading-lg font-bold">Blogs &amp; News</h1>
          <p className="text-body-md text-muted-foreground">
            Career tips, education insights, and district news for job seekers
            and employers.
          </p>
          <BlogSearchInput filters={filters} />
        </div>
      </Card>

      <Card
        as="section"
        padded="none"
        edge="flush"
        tone="transparent"
        layout="container"
        aria-label="Articles"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <BlogCategoryFilter
            categories={jobCategoryCounts}
            filters={filters}
          />
          <BlogSortFilter />
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            {blogs.length > 0 ? (
              <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2" role="list">
                {blogs.map((blog) => (
                  <li key={blog.blogId}>
                    <BlogArticleCard blog={blog} />
                  </li>
                ))}
              </ul>
            ) : (
              <BlogEmptyState filters={filters} hasError={!success} />
            )}

            {total > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-4 text-body-md text-muted-foreground">
                <span>
                  Showing {firstShown}-{lastShown} of {total} Articles
                </span>
                {totalPages > 1 && (
                  <BlogPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                  />
                )}
              </div>
            )}
          </div>

          <BlogSidebar
            categories={jobCategoryCounts}
            tags={tags}
            filters={filters}
          />
        </div>
      </Card>
    </main>
  );
}
