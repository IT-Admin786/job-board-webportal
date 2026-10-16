import type { Metadata } from "next";

import { BlogArticleCard, BlogSidebar } from "@/components/blog";
import { CommonSelect, SearchInput } from "@/components/common";
import { Pagination } from "@/components/jobs";
import { Button, Card } from "@/components/ui";

import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BLOG_SORT_OPTIONS,
  BLOG_TOTAL_ARTICLES,
  BLOG_TOTAL_PAGES,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Blogs & News",
  description:
    "Career tips, education insights, and district news for job seekers and employers.",
};

export default function BlogListingPage() {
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
          <SearchInput
            placeholder="Search articles..."
            aria-label="Search articles"
            containerClassName="w-full max-w-md"
          />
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
          <div className="flex items-center gap-2 text-body-md text-muted-foreground">
            <span id="blog-sort-label">Sort by:</span>
            <CommonSelect
              aria-labelledby="blog-sort-label"
              options={BLOG_SORT_OPTIONS}
              defaultValue={String(BLOG_SORT_OPTIONS[0].value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2" role="list">
              {BLOG_ARTICLES.map((article) => (
                <li key={article.slug}>
                  <BlogArticleCard article={article} />
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center justify-between gap-4 text-body-md text-muted-foreground">
              <span>
                Showing 1–{BLOG_ARTICLES.length} of {BLOG_TOTAL_ARTICLES}{" "}
                Articles
              </span>
              <Pagination currentPage={1} totalPages={BLOG_TOTAL_PAGES} />
            </div>
          </div>

          <BlogSidebar />
        </div>
      </Card>
    </main>
  );
}
