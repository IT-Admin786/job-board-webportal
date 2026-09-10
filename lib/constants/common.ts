export const DEFAULT_API_ERROR_MESSAGE = "Something went wrong. Please try again in a moment.";

export enum DateFormat {
  DATE = "dd/MM/yyyy",
  DATE_TIME = "dd/MM/yyyy hh:mm a",
  TIME = "hh:mm a",
  DATE_IN_Y_M_D = "yyyy-MM-dd",
  ISO_DATE = "yyyy-MM-ddTHH:mm:ss.SSSZ",
  MONTH_YEAR = "MMM yyyy",
  LONG_DATE = "dd MMMM yyyy",
}

export const PATHS = {
  HOME: "/",
  JOBS: {
    LIST: "/jobs",
    DETAIL: "/jobs/:jobId",
    APPLY: "/jobs/:jobId/apply",
  },
} as const;
