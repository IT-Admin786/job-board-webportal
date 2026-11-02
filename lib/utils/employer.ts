import type { Route } from "next";

import { PATHS } from "@/lib/constants";

export function getEmployerApplicationDetailLink(
  jobApplicationId: string,
): Route {
  return PATHS.EMPLOYER.APPLICATION_DETAIL.replace(
    ":id",
    jobApplicationId,
  ) as Route;
}
