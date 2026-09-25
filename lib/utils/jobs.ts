import type { Route } from "next";

import { PATHS } from "@/lib/constants";
import { LocationSelectOption } from "@/lib/types";

export function getJobDetailLink(jobId: string): Route {
  return PATHS.JOBS.DETAIL.replace(":id", jobId) as Route;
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
