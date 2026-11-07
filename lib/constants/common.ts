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
}

export const PATH_LABELS = {
  HOME: "Home",
  ABOUT: "About",
  CONTACT: "Contact",
  JOBS: "Jobs",
  LIST: "Find Jobs",
  FEATURED: "Featured Jobs",
  DETAIL: "Job Details",
  APPLY: "Apply",
  BLOG: "Blog",
  EMPLOYER: "Employer",
  SIGN_UP: "Sign Up",
  SIGN_IN: "Sign In",
  VERIFY_OTP: "Verify OTP",
  DASHBOARD: "Dashboard",
  JOB_DETAIL: "Job",
  JOB_PREVIEW: "Job Preview",
  APPLICATIONS: "Applications",
  APPLICATION_DETAIL: "Application",
  POST_JOB: "Post a Job",
} as const;

export const PATHS = {
  HOME: "/",
  ABOUT: "/about-us",
  CONTACT: "/contact-us",
  JOBS: {
    LIST: "/jobs",
    FEATURED: "/jobs/featured",
    DETAIL: "/jobs/:id",
    APPLY: "/jobs/:id/apply",
  },
  BLOG: {
    LIST: "/blog",
    DETAIL: "/blog/:slug",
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
  },
} satisfies PathTree;

export const COPIED_FEEDBACK_DURATION_MS = 2000;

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

/** Marks the wrapper of a form field so its first error can be focused. */
export const FORM_FIELD_ATTRIBUTE = "data-field";

/** Text-like controls are focused before checkboxes, radios and buttons. */
export const FOCUSABLE_TEXT_CONTROL_SELECTOR =
  'input:not([type="checkbox"]):not([type="radio"]):not([disabled]), textarea:not([disabled]), [contenteditable="true"]';

export const FOCUSABLE_CONTROL_SELECTOR =
  'input:not([disabled]), button:not([disabled]), textarea:not([disabled]), [contenteditable="true"]';
