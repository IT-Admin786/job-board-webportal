import type { BlogCategory, BlogRelatedJob, SelectOption } from "@/lib/types";
import { BlogSortByEnum } from "@/lib/types/blog";

export const BLOG_LIST_CACHE_TAG = "blogs";

export const BLOG_POST_CACHE_TAG_PREFIX = "blog";

/** Fallback expiry for cached blogs, in case a revalidate call from the backend is missed. */
export const BLOG_CACHE_MAX_AGE_SECONDS = 3600;

export const BLOG_PAGE_LIMIT = 6;

export const WORDS_PER_MINUTE = 200;

export const BLOG_COMMENTS_PAGE_LIMIT = 5;

export const BLOG_COMMENT_AUTHOR_LABEL = "Anonymous Reader";

export const COMMENT_PHONE_MIN_LENGTH = 6;

export const COMMENT_PHONE_MAX_LENGTH = 20;

export const BLOG_CATEGORIES: BlogCategory[] = [
  { label: "All", count: 196, slug: "" },
  { label: "Career Tips", count: 54, slug: "career-tips" },
  { label: "School Districts", count: 31, slug: "school-districts" },
  { label: "Special Education", count: 82, slug: "special-education" },
  { label: "Employer Insights", count: 18, slug: "employer-insights" },
  { label: "Job Market", count: 14, slug: "job-market" },
  { label: "Certifications", count: 24, slug: "certifications" },
];

export const BLOG_DEFAULT_SORT = BlogSortByEnum.NEWEST;

export const BLOG_SORT_OPTIONS: SelectOption[] = [
  { value: BlogSortByEnum.NEWEST, label: "Newest First" },
  { value: BlogSortByEnum.OLDEST, label: "Oldest First" },
  { value: BlogSortByEnum.POPULAR, label: "Most Popular" },
];

export const BLOG_POPULAR_TAGS = [
  "#relocation",
  "#california",
  "#iep",
  "#sped",
  "#certification",
  "#paraprofessional",
  "#school-district",
  "#job-tips",
  "#hiring",
];

export const BLOG_SHARE_CHANNELS = ["Twitter/X", "LinkedIn", "Facebook"];

export const BLOG_RELATED_JOBS: BlogRelatedJob[] = [
  {
    title: "Special Education Teacher — Elementary",
    company: "Lincoln USD",
    location: "Sacramento, CA",
    type: "Full-time",
    tag: "Relocation Assistance",
    salary: "$55k–$70k",
  },
  {
    title: "Speech-Language Pathologist",
    company: "San Francisco USD",
    location: "San Francisco, CA",
    type: "Full-time",
    tag: "Relocation Assistance",
    salary: "$72k–$88k",
  },
  {
    title: "Intervention Specialist",
    company: "Oakland USD",
    location: "Oakland, CA",
    type: "Full-time",
    salary: "$60k–$75k",
  },
];
