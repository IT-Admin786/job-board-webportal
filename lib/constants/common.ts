import {
  GenderEnum,
  SelectOption,
  ShareChannel,
  type PathTree,
} from "@/lib/types";
import { capitalize, removeDelimiters } from "@/lib/utils/common";

export const DEFAULT_API_ERROR_MESSAGE =
  "Something went wrong. Please try again in a moment.";

export const DEFAULT_PAGE_LIMIT = 10;

export const FALLBACK_VALUE = "-";

export const UNAUTHORIZED_STATUS_CODE = 401;
export const NOT_FOUND_STATUS_CODE = 404;

export const DOCUMENT_MAX_SIZE_IN_MB = 5;

export const DOCUMENT_MAX_SIZE_IN_BYTES = DOCUMENT_MAX_SIZE_IN_MB * 1024 * 1024;

export const DOCUMENT_ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "image/jpeg",
  "image/png",
  "image/webp",
];

export const DOCUMENT_ACCEPT = ".pdf,.docx,.jpg,.jpeg,.png,.webp";

export const DOCUMENT_DESCRIPTION = `PDF, DOCX or image up to ${DOCUMENT_MAX_SIZE_IN_MB}MB`;

export enum DateFormat {
  DATE = "MM-dd-yyyy",
  DATE_TIME = "MM-dd-yyyy hh:mm a",
  TIME = "hh:mm a",
  DATE_IN_Y_M_D = "yyyy-MM-dd",
  ISO_DATE = "yyyy-MM-ddTHH:mm:ss.SSSZ",
  MONTH_YEAR = "MMM yyyy",
  LONG_DATE = "dd MMMM yyyy",
  MEDIUM_DATE = "MMM d, yyyy",
  FULL_DATE = "MMMM d, yyyy",
  FULL_DATE_TIME = "MMMM d, yyyy 'at' h:mm a",
}

export const PATH_LABELS = {
  HOME: "Home",
  ABOUT: "About",
  CONTACT: "Contact",
  TERMS: "Terms and Conditions",
  JOBS: "Jobs",
  LIST: "Find Jobs",
  FEATURED: "Featured Jobs",
  DETAIL: "Job Details",
  APPLY: "Apply",
  BLOG: "Blog",
  SCHOOLS: "Schools",
  EMPLOYER: "Employer",
  CANDIDATE: "Candidate",
  SIGN_UP: "Sign Up",
  SIGN_IN: "Sign In",
  FORGOT_PASSWORD: "Forgot Password",
  RESET_PASSWORD: "Reset Password",
  EMAIL_SIGN_IN: "Email Sign In",
  VERIFY_OTP: "Verify OTP",
  VERIFY_EMAIL: "Verify Email",
  CHECK_EMAIL: "Check Email",
  DASHBOARD: "Dashboard",
  JOB_DETAIL: "Job",
  JOB_PREVIEW: "Job Preview",
  APPLICATIONS: "Applications",
  APPLICATION_DETAIL: "Application",
  POST_JOB: "Post a Job",
  PROFILE_OVERVIEW: "Profile Overview",
  RESUME_AND_DOCUMENTS: "Resume & Documents",
  NOTIFICATIONS: "Notifications",
  SETTINGS: "Settings",
  NOTIFICATION_SETTINGS: "Notification Settings",
} as const;

export const PATHS = {
  HOME: "/",
  ABOUT: "/about-us",
  CONTACT: "/contact-us",
  TERMS: "/terms-and-conditions",
  JOBS: {
    LIST: "/jobs",
    FEATURED: "/jobs/featured",
    DETAIL: "/jobs/:id",
    APPLY: "/jobs/:id/apply",
  },
  SCHOOLS: {
    LIST: "/schools",
    DETAIL: "/schools/:slug",
  },
  BLOG: {
    LIST: "/blog",
    DETAIL: "/blog/:slug",
  },
  CANDIDATE: {
    SIGN_UP: "/candidates/sign-up",
    SIGN_IN: "/candidates/sign-in",
    FORGOT_PASSWORD: "/candidates/forgot-password",
    RESET_PASSWORD: "/candidates/reset-password",
    EMAIL_SIGN_IN: "/candidates/email-sign-in",
    VERIFY_OTP: "/candidates/verify-otp",
    VERIFY_EMAIL: "/candidates/verify-email",
    CHECK_EMAIL: "/candidates/check-email",
    PROFILE_OVERVIEW: "/candidate/profile/overview",
    RESUME_AND_DOCUMENTS: "/candidate/documents",
    NOTIFICATIONS: "/candidate/notifications",
    SETTINGS: "/candidate/settings",
    NOTIFICATION_SETTINGS: "/candidate/settings/notifications",
    APPLICATIONS: "/jobs/applications",
    APPLICATION_DETAIL: "/jobs/applications/:id",
  },
  EMPLOYER: {
    SIGN_UP: "/employers/sign-up",
    SIGN_IN: "/employers/sign-in",
    VERIFY_OTP: "/employers/verify-otp",
    DASHBOARD: "/employers/dashboard",
    JOBS: "/employers/jobs",
    JOB_DETAIL: "/employers/jobs/:id",
    JOB_PREVIEW: "/employers/jobs/:id/preview",
    APPLICATIONS: "/employers/applications",
    APPLICATION_DETAIL: "/employers/applications/:id",
    POST_JOB: "/employers/post-job",
    PROFILE_OVERVIEW: "/employers/profile/overview",
    NOTIFICATIONS: "/employers/notifications",
    SETTINGS: "/employers/settings",
    NOTIFICATION_SETTINGS: "/employers/settings/notifications",
  },
} satisfies PathTree;

export const COPIED_FEEDBACK_DURATION_MS = 2000;

export const AUTH_COOKIE_NAMES = [
  "employer_access_token",
  "contact_access_token",
];

export const REVALIDATE_SECRET_HEADER = "x-revalidate-secret";

export const SHARE_CHANNEL_LABELS: Record<ShareChannel, string> = {
  [ShareChannel.WHATSAPP]: "WhatsApp",
  [ShareChannel.FACEBOOK]: "Facebook",
  [ShareChannel.X]: "X",
  [ShareChannel.LINKEDIN]: "LinkedIn",
  [ShareChannel.EMAIL]: "Email",
};

export const getGenderOptions = (): SelectOption[] => [
  { value: GenderEnum.MALE, label: capitalize(GenderEnum.MALE.toLowerCase()) },
  {
    value: GenderEnum.FEMALE,
    label: capitalize(GenderEnum.FEMALE.toLowerCase()),
  },
  {
    value: GenderEnum.OTHER,
    label: capitalize(GenderEnum.OTHER.toLowerCase()),
  },
  {
    value: GenderEnum.PREFER_NOT_TO_SAY,
    label: capitalize(
      removeDelimiters(GenderEnum.PREFER_NOT_TO_SAY.toLowerCase()),
    ),
  },
];

export const COUNTRY_NAME_MAX_LENGTH = 100;

export const DESCRIPTION_MAX_LENGTH = 1000;

/** Gmail's compose window; `to` pre-fills the recipient. */
export const GMAIL_COMPOSE_URL = "https://mail.google.com/mail/?view=cm&fs=1";

export const SIDEBAR_COOKIE_NAME = "sidebar_state";

/** The dashboard that last toggled the sidebar; another dashboard starts expanded. */
export const SIDEBAR_SCOPE_COOKIE_NAME = "sidebar_scope";

export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export const SIDEBAR_KEYBOARD_SHORTCUT = "b";

/** Below this width the sidebar opens as a drawer. Must equal Tailwind's default `lg` breakpoint, which the sidebar's `lg:` classes use. */
export const SIDEBAR_MOBILE_BREAKPOINT = "64rem";

export const SIDEBAR_HOVER_OPEN_DELAY_MS = 500;
