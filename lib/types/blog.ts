import type { BadgeTone } from "@/lib/types/common-components";

export interface BlogCategory {
  label: string;
  count: number;
  slug: string;
}

export interface BlogArticle {
  slug: string;
  category: string;
  categoryTone: BadgeTone;
  readTimeInMinutes: number;
  title: string;
  excerpt: string;
  tags: string[];
  date: string;
}

export interface BlogPostSection {
  heading: string;
  body: string;
  list?: string[];
}

export interface BlogRelatedJob {
  title: string;
  company: string;
  location: string;
  type: string;
  tag?: string;
  salary: string;
}
