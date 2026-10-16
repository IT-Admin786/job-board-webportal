import type { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getBlogPostLink(slug: string): Route {
  return PATHS.BLOG.DETAIL.replace(":slug", slug) as Route;
}
