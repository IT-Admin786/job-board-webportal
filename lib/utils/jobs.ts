import type { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getJobDetailLink(jobId: string): Route {
  return PATHS.JOBS.DETAIL.replace(":jobId", jobId) as Route;
}

export function getJobApplyLink(jobId: string): Route {
  return PATHS.JOBS.APPLY.replace(":jobId", jobId) as Route;
}
