import {
  ArrowRight,
  Briefcase,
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
  Users,
} from "lucide-react";

import {
  ApplicantSortByEnum,
  ApplicantSortOption,
  ApplicationFilters,
  BadgeTone,
  EmployerDashboardStat,
  EmployerJobFilters,
  EmployerJobSortOption,
  EmployerNavItem,
  FilterOptionEnum,
  JobApplicationActivityTypeEnum,
  JobApplicationStatusEnum,
  JobContentSection,
  JobPerformanceSortByEnum,
  JobStatusEnum,
  JobStatusTransition,
  PreferredContactMethodEnum,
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

export const EMPLOYER_NAV_ITEMS: EmployerNavItem[] = [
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

export const UNASSIGNED_LABEL = "Unassigned";

/** Shown for employer actions the backend doesn't support yet. */
export const ACTION_NOT_AVAILABLE_MESSAGE =
  "This action will be available soon.";

/** The stage the primary action on an application moves it to. */
export const NEXT_APPLICATION_STATUS: Partial<
  Record<JobApplicationStatusEnum, JobApplicationStatusEnum>
> = {
  [JobApplicationStatusEnum.APPLIED]: JobApplicationStatusEnum.SHORTLISTED,
  [JobApplicationStatusEnum.SHORTLISTED]: JobApplicationStatusEnum.HIRED,
};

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

/** Same headings as the public job page, so employers see what candidates see. */
export const JOB_CONTENT_SECTIONS: JobContentSection[] = [
  { key: "description", title: "About the Role" },
  { key: "responsibilities", title: "Responsibilities" },
  { key: "requirements", title: "Requirements" },
  { key: "preferredQualifications", title: "Preferred Qualifications" },
  { key: "benefits", title: "Benefits" },
  { key: "workSchedule", title: "Work Schedule" },
];
export const APPLICANT_ACTIVITIES_PAGE_LIMIT = 20;

export const APPLICANT_NOTES_PAGE_LIMIT = 20;

export const APPLICANT_NOTE_MAX_LENGTH = 5000;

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
