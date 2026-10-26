import type { Route } from "next";

import { PATHS } from "@/lib/constants";
import type { JobDetailCategory } from "@/lib/schemas/jobs/job-detail-view";
import { LocationSelectOption } from "@/lib/types";

export function getJobDetailLink(jobId: string): Route {
  return PATHS.JOBS.DETAIL.replace(":id", jobId) as Route;
}

/** Jobs list filtered by a job category; the name lets the search bar show it. */
export function getJobsByCategoryLink(
  category: JobDetailCategory | null | undefined,
): Route {
  if (!category) return PATHS.JOBS.LIST;

  const query = new URLSearchParams({
    jobCategoryId: category.jobCategoryId,
    categoryName: category.name,
  });

  return `${PATHS.JOBS.LIST}?${query}` as Route;
}

export function getJobApplyLink(jobId: string): Route {
  return PATHS.JOBS.APPLY.replace(":id", jobId) as Route;
}

export const setLocationAndCoordinates = (
  location: LocationSelectOption | null,
  onChange: (value: string) => void,
  setAddress: (label: string) => void,
) => {
  if (location) {
    onChange(location.latitude + "," + location.longitude);
    setAddress(location.label);
  } else {
    onChange("");
    setAddress("");
  }
};
