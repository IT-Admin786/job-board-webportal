import type { SelectOption } from "@/lib/types";
import { BlogSortByEnum } from "@/lib/types/blog";

export const BLOG_LIST_CACHE_TAG = "blogs";

export const BLOG_POST_CACHE_TAG_PREFIX = "blog";

/** Fallback expiry for cached blogs, in case a revalidate call from the backend is missed. */
export const BLOG_CACHE_MAX_AGE_SECONDS = 3600;

export const BLOG_PAGE_LIMIT = 6;

export const BLOG_READING_WPM = 200;

export const BLOG_COMMENTS_PAGE_LIMIT = 5;

export const BLOG_COMMENT_AUTHOR_LABEL = "Anonymous Reader";

export const LIKED_BLOGS_STORAGE_KEY = "liked-blogs";

export const COMMENT_PHONE_MIN_LENGTH = 6;

export const COMMENT_PHONE_MAX_LENGTH = 20;

export const BLOG_DEFAULT_SORT = BlogSortByEnum.NEWEST;

export const BLOG_SORT_OPTIONS: SelectOption[] = [
  { value: BlogSortByEnum.NEWEST, label: "Newest First" },
  { value: BlogSortByEnum.OLDEST, label: "Oldest First" },
  { value: BlogSortByEnum.POPULAR, label: "Most Popular" },
];

export const BLOG_POPULAR_TAGS_LIMIT = 10;

/** Categories shown next to "All" in the list filter; the sidebar shows all. */
export const BLOG_CATEGORY_FILTER_LIMIT = 6;

export const BLOG_RELATED_JOBS_LIMIT = 3;
