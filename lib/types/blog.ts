export interface BlogCategory {
  label: string;
  count: number;
  slug: string;
}

export interface BlogRelatedJob {
  title: string;
  company: string;
  location: string;
  type: string;
  tag?: string;
  salary: string;
}

export enum BlogSortByEnum {
  NEWEST = "newest",
  OLDEST = "oldest",
  POPULAR = "popular",
}

export type BlogListQueryParams = BaseApiQueryParams & {
  sortBy?: BlogSortByEnum;
};
