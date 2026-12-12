import {
  ArrowRight,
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
  StickyNote,
  TriangleAlert,
  Undo2,
  UserCheck,
  Users,
} from "lucide-react";

import {
  ApplicantFilterDraft,
  ApplicantFilterFieldKindEnum,
  ApplicantFilterSection,
  ApplicantReviewStage,
  ApplicantSortByEnum,
  ApplicantSortOption,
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
  ScreeningEvaluationEnum,
  SelectOption,
  SortOrderEnum,
} from "@/lib/types";
import { PATHS } from "./common";

export const EMPLOYER_SIGN_UP_STATS = [
  "50K+ Active Candidates",
  "12K+ Companies",
  "95% Satisfaction",
];

export const EMPLOYER_TESTIMONIAL = {
  quote:
    "Rolenaro helped us fill 12 teaching roles in just 6 weeks. The verified employer badge made a real difference in candidate trust.",
  author: "Sarah Chen, Director of Talent",
  organization: "Northstar Academy",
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

export const APPLICANT_ACTIVITY_ICONS: Record<
  JobApplicationActivityTypeEnum,
  LucideIcon
> = {
  [JobApplicationActivityTypeEnum.APPLIED]: FileUser,
  [JobApplicationActivityTypeEnum.STATUS_CHANGED]: ArrowRight,
  [JobApplicationActivityTypeEnum.REVIEWED]: Eye,
  [JobApplicationActivityTypeEnum.NOTE_ADDED]: StickyNote,
  [JobApplicationActivityTypeEnum.NOTE_UPDATED]: StickyNote,
  [JobApplicationActivityTypeEnum.NOTE_DELETED]: StickyNote,
};

/** Employer-only API routes; a 401 from these means the employer's session has ended. */
export const EMPLOYER_API_PATH_PREFIX = "/employer/";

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
  DATE_FROM: "dateFrom",
  DATE_TO: "dateTo",
  AUTO_ADVANCE: "autoAdvance",
} as const;

/** The one-click decisions offered for an applicant in each stage. */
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
  [JobApplicationStatusEnum.HIRED]: [JobApplicationStatusEnum.SHORTLISTED],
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

export const SCREENING_EVALUATION_LABELS: Record<
  ScreeningEvaluationEnum,
  string
> = {
  [ScreeningEvaluationEnum.MEETS]: "Meets requirement",
  [ScreeningEvaluationEnum.NEEDS_REVIEW]: "Needs review",
  [ScreeningEvaluationEnum.DOES_NOT_MEET]: "Does not meet requirement",
  [ScreeningEvaluationEnum.NOT_EVALUATED]: "Not evaluated",
};

export const SCREENING_EVALUATION_OPTIONS: SelectOption[] = Object.values(
  ScreeningEvaluationEnum,
).map((evaluation) => ({
  value: evaluation,
  label: SCREENING_EVALUATION_LABELS[evaluation],
}));

/** Shown in the disposition bar's menu; the backend doesn't support them yet. */
export const UPCOMING_APPLICANT_ACTIONS = [
  "Schedule interview",
  "Forward to hiring manager",
];

export const NOT_PROVIDED_LABEL = "Not provided";

export const APPLIED_WITHIN_OPTIONS: SelectOption[] = [
  { value: "3", label: "Last 3 days" },
  { value: "7", label: "Last 7 days" },
  { value: "14", label: "Last 14 days" },
  { value: "30", label: "Last 30 days" },
];

export const ANY_FILTER_OPTION: SelectOption = { value: "any", label: "Any" };

export const EMPTY_APPLICANT_FILTER_DRAFT: ApplicantFilterDraft = {
  location: "",
  appliedWithin: String(ANY_FILTER_OPTION.value),
};

/** A date range from the URL that doesn't match any "Applied within" preset. */
export const CUSTOM_DATE_RANGE_OPTION: SelectOption = {
  value: "custom",
  label: "Custom range",
};

const YES_NO_FILTER_OPTIONS: SelectOption[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

/** Keys of the drawer filters the applicants API supports. */
export const APPLICANT_FILTER_KEYS = {
  LOCATION: "location",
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
        kind: ApplicantFilterFieldKindEnum.TEXT,
        isSupported: true,
      },
      {
        key: "workAuthorization",
        label: "Work authorization",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
      {
        key: "relocation",
        label: "Willingness to relocate",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: YES_NO_FILTER_OPTIONS,
      },
      {
        key: "workMode",
        label: "Work-mode preference",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
      {
        key: "availability",
        label: "Availability",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
    ],
  },
  {
    key: "experience",
    label: "Experience",
    fields: [
      {
        key: "experience",
        label: "Years of relevant experience",
        kind: ApplicantFilterFieldKindEnum.RANGE,
        bounds: [0, 20],
        boundsLabel: "0 years — 20+ years",
      },
      {
        key: "currentRole",
        label: "Current role",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
      {
        key: "previousEmployer",
        label: "Previous employer",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
      {
        key: "managementExperience",
        label: "Management experience",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: YES_NO_FILTER_OPTIONS,
      },
      {
        key: "industry",
        label: "Industry experience",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
    ],
  },
  {
    key: "skills_and_credentials",
    label: "Skills and credentials",
    fields: [
      {
        key: "requiredSkills",
        label: "Required skills",
        kind: ApplicantFilterFieldKindEnum.SKILLS,
      },
      {
        key: "preferredSkills",
        label: "Preferred skills",
        kind: ApplicantFilterFieldKindEnum.SKILLS,
      },
      {
        key: "certification",
        label: "Certifications",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
      {
        key: "educationLevel",
        label: "Education level",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
      {
        key: "degreeField",
        label: "Degree field",
        kind: ApplicantFilterFieldKindEnum.SELECT,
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
        isSupported: true,
      },
      {
        key: "hasResume",
        label: "Resume available",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: YES_NO_FILTER_OPTIONS,
      },
      {
        key: "hasCoverLetter",
        label: "Cover letter available",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: YES_NO_FILTER_OPTIONS,
      },
      {
        key: "hasNotes",
        label: "Internal notes present",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: YES_NO_FILTER_OPTIONS,
      },
      {
        key: "hasUnread",
        label: "Unread activity",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: YES_NO_FILTER_OPTIONS,
      },
      {
        key: "recruiter",
        label: "Assigned recruiter",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
    ],
  },
  {
    key: "screening_criteria",
    label: "Screening criteria",
    fields: [
      {
        key: "requiredAnswered",
        label: "Required questions answered",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
      {
        key: "requiredPassed",
        label: "Required questions passed",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
      {
        key: "screeningConcern",
        label: "Screening concern",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
      {
        key: "workAuthorizationResponse",
        label: "Work authorization response",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: SCREENING_EVALUATION_OPTIONS,
      },
      {
        key: "locationResponse",
        label: "Location response",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: SCREENING_EVALUATION_OPTIONS,
      },
      {
        key: "compensationResponse",
        label: "Compensation response",
        kind: ApplicantFilterFieldKindEnum.SELECT,
        options: SCREENING_EVALUATION_OPTIONS,
      },
    ],
  },
  {
    key: "rating_and_match",
    label: "Rating and match",
    fields: [
      {
        key: "matchScore",
        label: "Match score",
        kind: ApplicantFilterFieldKindEnum.RANGE,
        bounds: [0, 100],
        boundsLabel: "0% — 100%",
      },
      {
        key: "minRating",
        label: "Employer rating",
        kind: ApplicantFilterFieldKindEnum.SELECT,
      },
    ],
  },
  {
    key: "compensation",
    label: "Compensation",
    fields: [
      {
        key: "salary",
        label: "Candidate salary expectation",
        kind: ApplicantFilterFieldKindEnum.RANGE,
        bounds: [80000, 250000],
        boundsLabel: "$80k — $250k+",
        helperText: "Applicants without a stated expectation are excluded.",
      },
    ],
  },
  {
    key: "distance",
    label: "Distance",
    fields: [
      {
        key: "distance",
        label: "Distance from the job",
        kind: ApplicantFilterFieldKindEnum.RANGE,
        bounds: [0, 100],
        boundsLabel: "0 mi — 100+ mi",
      },
    ],
  },
];

export const DEFAULT_OPEN_FILTER_SECTIONS = [
  "candidate_profile",
  "experience",
  "skills_and_credentials",
];

export const FILTER_NOT_AVAILABLE_MESSAGE =
  "Not available yet: applications don't include this information.";
