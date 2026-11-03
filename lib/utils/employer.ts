import type { Route } from "next";

import { MATCH_SCORE_THRESHOLDS, PATHS } from "@/lib/constants";

export function getEmployerApplicationDetailLink(
  jobApplicationId: string,
): Route {
  return PATHS.EMPLOYER.APPLICATION_DETAIL.replace(
    ":id",
    jobApplicationId,
  ) as Route;
}

/** Text colour for a match score: green when strong, amber when fair, red when weak. */
export function getMatchScoreToneClassName(percent: number) {
  if (percent >= MATCH_SCORE_THRESHOLDS.STRONG) return "text-success";
  if (percent >= MATCH_SCORE_THRESHOLDS.FAIR) return "text-warning";

  return "text-destructive";
}
