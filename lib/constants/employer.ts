import {
  ArrowRight,
  Bell,
  Briefcase,
  Check,
  CirclePause,
  CirclePlay,
  CircleX,
  Eye,
  FileUser,
  LayoutDashboard,
  LucideIcon,
  RotateCcw,
  Send,
  Settings,
  StickyNote,
  TriangleAlert,
  Undo2,
  UserCheck,
  UserRound,
  Users,
} from "lucide-react";

import {
  ApplicantActivityDisplay,
  ApplicantFilterDraft,
  ApplicantFilterFieldKindEnum,
  ApplicantFilterSection,
  ApplicantReviewStage,
  ApplicantSortByEnum,
  ApplicantSortOption,
  ApplicationDateFilterEnum,
  ApplicationFilters,
  BadgeTone,
  DashboardNavItem,
  EmployerDashboardStat,
  EmployerJobFilters,
  EmployerJobSortOption,
  FilterOptionEnum,
  JobApplicationActivityTypeEnum,
  JobApplicationStatusEnum,
  JobPerformanceSortByEnum,
  JobStatusEnum,
  JobStatusTransition,
  PreferredContactMethodEnum,
  SelectOption,
  SortOrderEnum,
} from "@/lib/types";
import { PATHS } from "./common";

export const EMPLOYER_SIGN_UP_PROMO = {
  title: "Hire the right educators, faster",
  description:
    "Create your employer account to post openings, review applicants, and manage your hiring in one place.",
  highlights: [
    "Post job openings in minutes",
    "Review and shortlist candidates easily",
    "Reach educators in your community",
  ],
};

export const EMPLOYER_ROLE = "employer";

export const EMPLOYER_DOB_MAX_AGE_IN_YEARS = 100;

export const OTP_LENGTH = 6;

export const OTP_RESEND_COOLDOWN_IN_SECONDS = 60;

export const EMPLOYER_CONSOLE_LABEL = "Rolenaro for Employers";

export const EMPLOYER_NAV_ITEMS: DashboardNavItem[] = [
  {
    label: "Dashboard",
    href: PATHS.EMPLOYER.DASHBOARD,
    icon: LayoutDashboard,
  },
  {
    label: "Jobs",
    href: PATHS.EMPLOYER.JOBS,
    icon: Briefcase,
  },
  {
    label: "Applications",
    href: PATHS.EMPLOYER.APPLICATIONS,
    icon: FileUser,
  },
  {
    label: "Profile Overview",
    href: PATHS.EMPLOYER.PROFILE_OVERVIEW,
    icon: UserRound,
  },
  {
    label: "Notifications",
    href: PATHS.EMPLOYER.NOTIFICATIONS,
    icon: Bell,
  },
  {
    label: "Settings",
    href: PATHS.EMPLOYER.SETTINGS,
    icon: Settings,
  },
];

export const EMPLOYER_DASHBOARD_STATS: EmployerDashboardStat[] = [
  {
    key: "activeJobs",
    label: "Active Jobs",
    icon: Briefcase,
    iconClassName: "bg-primary-subtle text-primary",
  },
  {
    key: "totalApplicants",
    label: "Total Applicants",
    icon: Users,
    iconClassName:
      "bg-accent-purple-subtle text-accent-purple-subtle-foreground",
  },
  {
    key: "expiringSoon",
    label: "Expiring Soon",
    icon: TriangleAlert,
    iconClassName: "bg-warning-subtle text-warning-subtle-foreground",
  },
];

export const DASHBOARD_JOB_PERFORMANCE_LIMIT = 6;

export const JOB_STATUS_LABELS: Record<JobStatusEnum, string> = {
  [JobStatusEnum.OPEN]: "Active",
  [JobStatusEnum.PENDING]: "Pending",
  [JobStatusEnum.PAUSED]: "Paused",
  [JobStatusEnum.CLOSED]: "Closed",
};

export const JOB_STATUS_TONE: Record<JobStatusEnum, BadgeTone> = {
  [JobStatusEnum.OPEN]: "success",
  [JobStatusEnum.PENDING]: "info",
  [JobStatusEnum.PAUSED]: "neutral",
  [JobStatusEnum.CLOSED]: "neutral",
};

export const JOB_VERIFICATION_PENDING_REASON =
  "This job uses a school you added, which our team hasn't verified yet. Candidates can't see it until the school is verified.";

export const DASHBOARD_RECENT_APPLICANTS_LIMIT = 5;

export const APPLICATION_STATUS_LABELS: Record<
  JobApplicationStatusEnum,
  string
> = {
  [JobApplicationStatusEnum.DRAFT]: "Draft",
  [JobApplicationStatusEnum.APPLIED]: "Applied",
  [JobApplicationStatusEnum.SHORTLISTED]: "Shortlisted",
  [JobApplicationStatusEnum.HIRED]: "Hired",
  [JobApplicationStatusEnum.REJECTED]: "Rejected",
};

export const APPLICATION_STATUS_TONE: Record<
  JobApplicationStatusEnum,
  BadgeTone
> = {
  [JobApplicationStatusEnum.DRAFT]: "neutral",
  [JobApplicationStatusEnum.APPLIED]: "neutral",
  [JobApplicationStatusEnum.SHORTLISTED]: "info",
  [JobApplicationStatusEnum.HIRED]: "success",
  [JobApplicationStatusEnum.REJECTED]: "danger",
};

export const APPLICATIONS_PAGE_LIMIT = 10;

/** Enough to list every job in the "Viewing applications for" filter. */
export const APPLICATIONS_JOB_FILTER_LIMIT = 100;

export const DEFAULT_APPLICATION_FILTERS: ApplicationFilters = {
  jobId: FilterOptionEnum.ALL,
  stage: FilterOptionEnum.ALL,
  location: "",
};

export const APPLICANT_SORT_OPTIONS: ApplicantSortOption[] = [
  {
    value: "newest",
    label: "Newest First",
    sortBy: ApplicantSortByEnum.APPLICATION_DATE,
    sortOrder: SortOrderEnum.DESC,
  },
  {
    value: "oldest",
    label: "Oldest First",
    sortBy: ApplicantSortByEnum.APPLICATION_DATE,
    sortOrder: SortOrderEnum.ASC,
  },
  {
    value: "name",
    label: "Candidate Name",
    sortBy: ApplicantSortByEnum.CANDIDATE_NAME,
    sortOrder: SortOrderEnum.ASC,
  },
  {
    value: "experience",
    label: "Most Experience",
    sortBy: ApplicantSortByEnum.EXPERIENCE,
    sortOrder: SortOrderEnum.DESC,
  },
  {
    value: "stage",
    label: "Stage",
    sortBy: ApplicantSortByEnum.CURRENT_STAGE,
    sortOrder: SortOrderEnum.ASC,
  },
];

/** Drafts never reach employers, so they are not a filter option. */
export const APPLICATION_STAGE_FILTER_OPTIONS: SelectOption[] = [
  { value: FilterOptionEnum.ALL, label: "All Stages" },
  ...Object.values(JobApplicationStatusEnum)
    .filter((status) => status !== JobApplicationStatusEnum.DRAFT)
    .map((status) => ({
      value: status,
      label: APPLICATION_STATUS_LABELS[status],
    })),
];

export const APPLICATION_STAGE_OPTIONS =
  APPLICATION_STAGE_FILTER_OPTIONS.filter(
    ({ value }) => value !== FilterOptionEnum.ALL,
  );

export const ALL_JOBS_FILTER_OPTION: SelectOption = {
  value: FilterOptionEnum.ALL,
  label: "All Jobs",
};

/** Shown for employer actions the backend doesn't support yet. */
export const ACTION_NOT_AVAILABLE_MESSAGE =
  "This action will be available soon.";

export const PREFERRED_CONTACT_METHOD_LABELS: Record<
  PreferredContactMethodEnum,
  string
> = {
  [PreferredContactMethodEnum.EMAIL]: "Email",
  [PreferredContactMethodEnum.MOBILE]: "Phone",
  [PreferredContactMethodEnum.BOTH]: "Email or phone",
};

/** Match scores at or above these percentages count as strong or fair. */
export const MATCH_SCORE_THRESHOLDS = {
  STRONG: 75,
  FAIR: 50,
};

export const EMPLOYER_JOBS_PAGE_LIMIT = 10;

export const DEFAULT_EMPLOYER_JOB_FILTERS: EmployerJobFilters = {
  status: FilterOptionEnum.ALL,
};

export const JOB_STATUS_FILTER_OPTIONS: SelectOption[] = [
  { value: FilterOptionEnum.ALL, label: "All Statuses" },
  ...Object.values(JobStatusEnum).map((status) => ({
    value: status,
    label: JOB_STATUS_LABELS[status],
  })),
];

export const EMPLOYER_JOB_SORT_OPTIONS: EmployerJobSortOption[] = [
  { value: JobPerformanceSortByEnum.MOST_RECENT, label: "Most Recent" },
  { value: JobPerformanceSortByEnum.MOST_APPLICANTS, label: "Most Applicants" },
  { value: JobPerformanceSortByEnum.EXPIRING_SOON, label: "Expiring Soon" },
];

const CLOSE_JOB_TRANSITION: JobStatusTransition = {
  label: "Close Job",
  icon: CircleX,
  status: JobStatusEnum.CLOSED,
  isDestructive: true,
};

/** The status changes offered in a job's row actions, by its current status. */
export const JOB_STATUS_TRANSITIONS: Record<
  JobStatusEnum,
  JobStatusTransition[]
> = {
  [JobStatusEnum.PENDING]: [
    { label: "Publish Job", icon: Send, status: JobStatusEnum.OPEN },
  ],
  [JobStatusEnum.OPEN]: [
    { label: "Pause Job", icon: CirclePause, status: JobStatusEnum.PAUSED },
    CLOSE_JOB_TRANSITION,
  ],
  [JobStatusEnum.PAUSED]: [
    { label: "Resume Job", icon: CirclePlay, status: JobStatusEnum.OPEN },
    CLOSE_JOB_TRANSITION,
  ],
  [JobStatusEnum.CLOSED]: [
    { label: "Reopen Job", icon: RotateCcw, status: JobStatusEnum.OPEN },
  ],
};

export const APPLICANT_ACTIVITIES_PAGE_LIMIT = 20;

export const APPLICANT_NOTES_PAGE_LIMIT = 20;

export const APPLICANT_NOTE_MAX_LENGTH = 5000;

/** The backend rejects an application remark longer than this. */
export const APPLICATION_REMARK_MAX_LENGTH = 255;

export const REJECTION_REMARK_SEPARATOR = " — ";

export const APPLICANT_ACTIVITY_DISPLAY: Record<
  JobApplicationActivityTypeEnum,
  ApplicantActivityDisplay
> = {
  [JobApplicationActivityTypeEnum.APPLIED]: {
    icon: FileUser,
    tone: "neutral",
  },
  [JobApplicationActivityTypeEnum.STATUS_CHANGED]: {
    icon: ArrowRight,
    tone: "primary",
  },
  [JobApplicationActivityTypeEnum.REVIEWED]: {
    icon: Eye,
    tone: "accent",
  },
  [JobApplicationActivityTypeEnum.NOTE_ADDED]: {
    icon: StickyNote,
    tone: "primary",
  },
  [JobApplicationActivityTypeEnum.NOTE_UPDATED]: {
    icon: StickyNote,
    tone: "primary",
  },
  [JobApplicationActivityTypeEnum.NOTE_DELETED]: {
    icon: StickyNote,
    tone: "primary",
  },
};

/** Employer-only API routes; a 401 from these means the employer's session has ended. */
export const EMPLOYER_API_PATH_PREFIX = "/employer/";

/** Every employer page lives under this path; proxy.ts requires the employer sign-in for them. */
export const EMPLOYER_ROUTE_PREFIX = "/employers";

/** The applicant review screen loads one job's applicants in a stage at once. */
export const APPLICANT_REVIEW_LIST_LIMIT = 100;

export const APPLICANT_REVIEW_MOBILE_LIST_COUNT = 6;

/** Lists, stage counts and the job barely change while reviewing, so moving between applicants reuses them. */
export const APPLICANT_REVIEW_STALE_TIME_MS = 60_000;

export const APPLICANT_REVIEW_STAGES: ApplicantReviewStage[] = [
  JobApplicationStatusEnum.APPLIED,
  JobApplicationStatusEnum.SHORTLISTED,
  JobApplicationStatusEnum.HIRED,
  JobApplicationStatusEnum.REJECTED,
];

/** Review context kept in the URL, so it survives moving between applicants. */
export const APPLICANT_REVIEW_PARAMS = {
  STAGE: "stage",
  SORT: "sort",
  LOCATION: "location",
  WORK_AUTHORIZATION: "isAuthorizedToWork",
  RELOCATION: "willingToRelocate",
  MIN_EXPERIENCE: "minYearsOfExperience",
  MAX_EXPERIENCE: "maxYearsOfExperience",
  CURRENT_ROLE: "currentRole",
  APPLICATION_DATE: "applicationDate",
  DATE_FROM: "dateFrom",
  DATE_TO: "dateTo",
  AUTO_ADVANCE: "autoAdvance",
} as const;

/** The review params that filter the applicant list; each is named after its API query param. */
export const APPLICANT_FILTER_PARAMS = [
  APPLICANT_REVIEW_PARAMS.LOCATION,
  APPLICANT_REVIEW_PARAMS.WORK_AUTHORIZATION,
  APPLICANT_REVIEW_PARAMS.RELOCATION,
  APPLICANT_REVIEW_PARAMS.MIN_EXPERIENCE,
  APPLICANT_REVIEW_PARAMS.MAX_EXPERIENCE,
  APPLICANT_REVIEW_PARAMS.CURRENT_ROLE,
  APPLICANT_REVIEW_PARAMS.APPLICATION_DATE,
  APPLICANT_REVIEW_PARAMS.DATE_FROM,
  APPLICANT_REVIEW_PARAMS.DATE_TO,
] as const;

/** The one-click decisions offered for an applicant in each stage; hired is final, so it has none. */
export const APPLICANT_STAGE_ACTIONS: Partial<
  Record<JobApplicationStatusEnum, ApplicantReviewStage[]>
> = {
  [JobApplicationStatusEnum.APPLIED]: [
    JobApplicationStatusEnum.SHORTLISTED,
    JobApplicationStatusEnum.REJECTED,
  ],
  [JobApplicationStatusEnum.SHORTLISTED]: [
    JobApplicationStatusEnum.HIRED,
    JobApplicationStatusEnum.REJECTED,
  ],
  [JobApplicationStatusEnum.REJECTED]: [
    JobApplicationStatusEnum.APPLIED,
    JobApplicationStatusEnum.SHORTLISTED,
  ],
};

export const APPLICANT_STAGE_ACTION_LABELS: Record<
  ApplicantReviewStage,
  string
> = {
  [JobApplicationStatusEnum.APPLIED]: "Return to Applied",
  [JobApplicationStatusEnum.SHORTLISTED]: "Shortlist",
  [JobApplicationStatusEnum.HIRED]: "Hire",
  [JobApplicationStatusEnum.REJECTED]: "Reject",
};

export const APPLICANT_STAGE_ACTION_ICONS: Record<
  ApplicantReviewStage,
  LucideIcon
> = {
  [JobApplicationStatusEnum.APPLIED]: Undo2,
  [JobApplicationStatusEnum.SHORTLISTED]: Check,
  [JobApplicationStatusEnum.HIRED]: UserCheck,
  [JobApplicationStatusEnum.REJECTED]: CircleX,
};

/** Marks a status change by the stage the applicant moved to. */
export const APPLICANT_STATUS_CHANGE_DISPLAY: Partial<
  Record<JobApplicationStatusEnum, ApplicantActivityDisplay>
> = {
  [JobApplicationStatusEnum.APPLIED]: {
    icon: APPLICANT_STAGE_ACTION_ICONS[JobApplicationStatusEnum.APPLIED],
    tone: "warning",
  },
  [JobApplicationStatusEnum.SHORTLISTED]: {
    icon: APPLICANT_STAGE_ACTION_ICONS[JobApplicationStatusEnum.SHORTLISTED],
    tone: "info",
  },
  [JobApplicationStatusEnum.HIRED]: {
    icon: APPLICANT_STAGE_ACTION_ICONS[JobApplicationStatusEnum.HIRED],
    tone: "success",
  },
  [JobApplicationStatusEnum.REJECTED]: {
    icon: APPLICANT_STAGE_ACTION_ICONS[JobApplicationStatusEnum.REJECTED],
    tone: "danger",
  },
};

export const OTHER_REJECTION_REASON = "Other";

export const REJECTION_REASON_OPTIONS: SelectOption[] = [
  "Does not meet required experience",
  "Missing required credential or certification",
  "Screening answers did not meet requirements",
  "Location or schedule mismatch",
  "Work authorization requirement",
  "Position filled",
  "Duplicate application",
  OTHER_REJECTION_REASON,
].map((reason) => ({ value: reason, label: reason }));

/** Before a reason is picked, the explanation limit assumes the longest one. */
export const LONGEST_REJECTION_REASON_LENGTH = Math.max(
  ...REJECTION_REASON_OPTIONS.map(({ value }) => String(value).length),
);

export const APPLICANT_NAME_FALLBACK = "Applicant";

export const STATUS_CHANGE_IN_PROGRESS_MESSAGE =
  "Another stage change is still saving. Try again in a moment.";

/** Shown in the disposition bar's menu; the backend doesn't support them yet. */
export const UPCOMING_APPLICANT_ACTIONS = [
  "Schedule interview",
  "Forward to hiring manager",
];

export const NOT_PROVIDED_LABEL = "Not provided";

export const APPLIED_WITHIN_OPTIONS: SelectOption[] = [
  { value: ApplicationDateFilterEnum.LAST_3_DAYS, label: "Last 3 days" },
  { value: ApplicationDateFilterEnum.LAST_7_DAYS, label: "Last 7 days" },
  { value: ApplicationDateFilterEnum.LAST_14_DAYS, label: "Last 14 days" },
  { value: ApplicationDateFilterEnum.LAST_30_DAYS, label: "Last 30 days" },
];

export const ANY_FILTER_LABEL = "Any";

export const ANY_FILTER_OPTION: SelectOption = {
  value: "any",
  label: ANY_FILTER_LABEL,
};

/** The experience slider's ends; the top end means "or more", so it isn't sent as a maximum. */
export const APPLICANT_EXPERIENCE_BOUNDS: [number, number] = [0, 20];

export const EMPTY_APPLICANT_FILTER_DRAFT: ApplicantFilterDraft = {
  location: String(ANY_FILTER_OPTION.value),
  workAuthorization: String(ANY_FILTER_OPTION.value),
  relocation: String(ANY_FILTER_OPTION.value),
  experience: APPLICANT_EXPERIENCE_BOUNDS,
  currentRole: "",
  appliedWithin: String(ANY_FILTER_OPTION.value),
};

/** A date range from the URL that doesn't match any "Applied within" preset. */
export const CUSTOM_DATE_RANGE_OPTION: SelectOption = {
  value: "custom",
  label: "Custom range",
};

const YES_NO_FILTER_OPTIONS: SelectOption[] = [
  { value: "true", label: "Yes" },
  { value: "false", label: "No" },
];

/** Keys of the drawer filters; each is a key of `ApplicantFilterDraft`. */
export const APPLICANT_FILTER_KEYS = {
  LOCATION: "location",
  WORK_AUTHORIZATION: "workAuthorization",
  RELOCATION: "relocation",
  EXPERIENCE: "experience",
  CURRENT_ROLE: "currentRole",
  APPLIED_WITHIN: "appliedWithin",
} as const;

export const APPLICANT_FILTER_SECTIONS: ApplicantFilterSection[] = [
  {
    key: "candidate_profile",
    label: "Candidate profile",
    fields: [
      {
        key: APPLICANT_FILTER_KEYS.LOCATION,
        label: "Candidate location",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: [],
      },
      {
        key: APPLICANT_FILTER_KEYS.WORK_AUTHORIZATION,
        label: "Work authorization",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: YES_NO_FILTER_OPTIONS,
      },
      {
        key: APPLICANT_FILTER_KEYS.RELOCATION,
        label: "Willingness to relocate",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: YES_NO_FILTER_OPTIONS,
      },
    ],
  },
  {
    key: "experience",
    label: "Experience",
    fields: [
      {
        key: APPLICANT_FILTER_KEYS.EXPERIENCE,
        label: "Years of relevant experience",
        kind: ApplicantFilterFieldKindEnum.RANGE,
        bounds: APPLICANT_EXPERIENCE_BOUNDS,
        boundsLabel: "0 years — 20+ years",
        helperText:
          "Applicants who didn't state their experience are excluded.",
      },
      {
        key: APPLICANT_FILTER_KEYS.CURRENT_ROLE,
        label: "Current role",
        kind: ApplicantFilterFieldKindEnum.TEXT,
        placeholder: "e.g. Teacher",
        helperText: "Matches the current job in the candidate's profile.",
      },
    ],
  },
  {
    key: "application_details",
    label: "Application details",
    fields: [
      {
        key: APPLICANT_FILTER_KEYS.APPLIED_WITHIN,
        label: "Application date",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: APPLIED_WITHIN_OPTIONS,
      },
    ],
  },
];

/** Active jobs listed on the employer profile; the rest are on the Jobs page. */
export const EMPLOYER_PROFILE_ACTIVE_JOBS_LIMIT = 2;

export const EMPLOYER_ACCOUNT_API_PATH = "/employer";

export const EMPLOYER_PROFILE_API_PATH = "/employer/profile";

export const EMPLOYER_RECRUITING_OVERVIEW_API_PATH =
  "/employer/jobs/recruiting-overview";

export const EMPLOYER_SCHOOL_API_PATH = "/employer/schools/me";

/** Form field of the photo in PUT /employer. */
export const EMPLOYER_PROFILE_PHOTO_FIELD_NAME = "profileImage";
