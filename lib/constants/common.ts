import type { PathTree } from "@/lib/types/common";

export const DEFAULT_API_ERROR_MESSAGE =
  "Something went wrong. Please try again in a moment.";

export const DEFAULT_PAGE_LIMIT = 10;

export const FALLBACK_VALUE = "-";

export enum DateFormat {
  DATE = "MM-dd-yyyy",
  DATE_TIME = "MM-dd-yyyy hh:mm a",
  TIME = "hh:mm a",
  DATE_IN_Y_M_D = "yyyy-MM-dd",
  ISO_DATE = "yyyy-MM-ddTHH:mm:ss.SSSZ",
  MONTH_YEAR = "MMM yyyy",
  LONG_DATE = "dd MMMM yyyy",
}

export const PATH_LABELS = {
  HOME: "Home",
  JOBS: "Jobs",
  LIST: "Find Jobs",
  FEATURED: "Featured Jobs",
  DETAIL: "Job Details",
  APPLY: "Apply",
} as const;

export const PATHS = {
  HOME: "/",
  JOBS: {
    LIST: "/jobs",
    FEATURED: "/jobs/featured",
    DETAIL: "/jobs/:id",
    APPLY: "/jobs/:id/apply",
  },
} satisfies PathTree;

export const COPIED_FEEDBACK_DURATION_MS = 2000;

export enum ShareChannel {
  WHATSAPP = "whatsapp",
  FACEBOOK = "facebook",
  X = "x",
  LINKEDIN = "linkedin",
  EMAIL = "email",
}

export interface ShareTarget {
  title: string;
  url: string;
}

export const SHARE_CHANNEL_LABELS: Record<ShareChannel, string> = {
  [ShareChannel.WHATSAPP]: "WhatsApp",
  [ShareChannel.FACEBOOK]: "Facebook",
  [ShareChannel.X]: "X",
  [ShareChannel.LINKEDIN]: "LinkedIn",
  [ShareChannel.EMAIL]: "Email",
};
