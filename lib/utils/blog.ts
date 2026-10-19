import type { Route } from "next";

import {
  BLOG_POST_CACHE_TAG_PREFIX,
  PATHS,
  WORDS_PER_MINUTE,
} from "@/lib/constants";
import type { ApiBlogAuthor } from "@/lib/schemas";
import { BlogSortByEnum } from "@/lib/types/blog";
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

  return Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
}

export function getBlogAuthorName(
  author: ApiBlogAuthor | null | undefined,
): string {
  return [author?.firstName, author?.lastName].filter(Boolean).join(" ");
}

export function isBlogSortBy(value: unknown): value is BlogSortByEnum {
  return Object.values(BlogSortByEnum).includes(value as BlogSortByEnum);
}
