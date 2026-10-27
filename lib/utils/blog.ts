import type { Route } from "next";

import {
  BLOG_POPULAR_TAGS_LIMIT,
  BLOG_POST_CACHE_TAG_PREFIX,
  BLOG_READING_WPM,
  PATHS,
} from "@/lib/constants";
import type {
  ApiBlog,
  ApiBlogJobCategoryCount,
  ApiBlogTag,
} from "@/lib/schemas";
import { BlogListQueryParams, BlogSortByEnum } from "@/lib/types/blog";
import { stripHtml } from "./html";

export function getBlogPostLink(slug: string): Route {
  return PATHS.BLOG.DETAIL.replace(":slug", slug) as Route;
}

/** Cache tag for a single blog post, e.g. "blog:my-first-post". */
export function getBlogCacheTag(slug: string): string {
  return `${BLOG_POST_CACHE_TAG_PREFIX}:${slug}`;
}

/** Estimates reading time from HTML content, rounded up to at least 1 minute. */
export function getReadTimeInMinutes(html: string): number {
  const wordCount = stripHtml(html).split(" ").filter(Boolean).length;

  return Math.max(1, Math.ceil(wordCount / BLOG_READING_WPM));
}

export function isBlogSortBy(value: unknown): value is BlogSortByEnum {
  return Object.values(BlogSortByEnum).includes(value as BlogSortByEnum);
}

/** Builds a /blog link that keeps the given filters and always starts at page 1. */
export function getBlogListLink(params?: BlogListQueryParams): Route {
  let basePath: Route = PATHS.BLOG.LIST;
  const query = new URLSearchParams();

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        query.set(key, String(value));
      }
    });

    const search = query.toString();
    if (search) {
      basePath = `${basePath}?${search}`;
    }
  }

  return basePath;
}

/** Unique tags of the given blogs, for the sidebar's Popular Tags. */
export function getPopularTags(
  blogs: ApiBlog[],
  limit: number = BLOG_POPULAR_TAGS_LIMIT,
): ApiBlogTag[] {
  const tags = new Map(
    blogs.flatMap((blog) => blog.categories).map((tag) => [tag.tagId, tag]),
  );

  return [...tags.values()].slice(0, limit);
}

/** Categories that have blogs, plus the selected one so it can still be cleared. */
export function getCategoriesWithBlogs(
  categories: ApiBlogJobCategoryCount[],
  selectedJobCategoryId?: string,
): ApiBlogJobCategoryCount[] {
  return categories.filter(
    (category) =>
      category.blogCount > 0 ||
      category.jobCategoryId === selectedJobCategoryId,
  );
}
