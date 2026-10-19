import type { Metadata } from "next";

import {
  BlogArticleCard,
  BlogPagination,
  BlogSidebar,
  BlogSortFilter,
} from "@/components/blog";
import { SearchInput } from "@/components/common";
import { Button, Card } from "@/components/ui";

import { getBlogs } from "@/lib/api";
import {
  BLOG_CATEGORIES,
  BLOG_DEFAULT_SORT,
  BLOG_PAGE_LIMIT,
  PATHS,
} from "@/lib/constants";
import { isBlogSortBy } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blogs & News",
  description:
    "Career tips, education insights, and district news for job seekers and employers.",
};

interface BlogListingPageProps {
  searchParams: Promise<{ page?: string; search?: string; sortBy?: string }>;
}

export default async function BlogListingPage({
  searchParams,
}: BlogListingPageProps) {
  const { page, search, sortBy } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  const { data: blogs = [], total = 0 } = await getBlogs({
    page: String(currentPage),
    limit: String(BLOG_PAGE_LIMIT),
    search: search || undefined,
    sortBy: isBlogSortBy(sortBy) ? sortBy : BLOG_DEFAULT_SORT,
  });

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
          <form
            action={PATHS.BLOG.LIST}
            role="search"
            className="w-full max-w-md"
          >
            <SearchInput
              name="search"
              defaultValue={search}
              placeholder="Search articles..."
              aria-label="Search articles"
            />
          </form>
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
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-1 flex-wrap gap-2">
            {BLOG_CATEGORIES.map((category, index) => (
              <Button
                key={category.slug}
                size="sm"
                variant={index === 0 ? "primary" : "ghost"}
                aria-pressed={index === 0}
                className="rounded-full"
              >
                {category.label}
              </Button>
            ))}
          </div>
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
              <p className="text-body-md text-muted-foreground">
                {search
                  ? `No articles found for "${search}".`
                  : "No articles published yet."}
              </p>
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

          <BlogSidebar />
        </div>
      </Card>
    </main>
  );
}
