import {
  Briefcase,
  FileUser,
  LayoutDashboard,
  TriangleAlert,
  Users,
} from "lucide-react";

import {
  ApplicantSortByEnum,
  ApplicantSortOption,
  ApplicationFilters,
  BadgeTone,
  EmployerDashboardStat,
  EmployerNavItem,
  JobApplicationStatusEnum,
  JobStatusEnum,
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

export const JOB_PERFORMANCE_COLUMNS = [
  "Job Title",
  "Status",
  "Applicants",
  "Posted",
  "Expires",
];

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

export const RECENT_APPLICANTS_COLUMNS = [
  "Candidate",
  "Applied For",
  "Date",
  "Stage",
];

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

export const ALL_FILTER_VALUE = "all";

export const APPLICATIONS_COLUMNS = [
  "Candidate",
  "Job Applied For",
  "Date",
  "Experience",
  "Stage",
  "Action",
];

export const DEFAULT_APPLICATION_FILTERS: ApplicationFilters = {
  jobId: ALL_FILTER_VALUE,
  stage: ALL_FILTER_VALUE,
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
  { value: ALL_FILTER_VALUE, label: "All Stages" },
  ...Object.values(JobApplicationStatusEnum)
    .filter((status) => status !== JobApplicationStatusEnum.DRAFT)
    .map((status) => ({
      value: status,
      label: APPLICATION_STATUS_LABELS[status],
    })),
];

export const APPLICATION_STAGE_OPTIONS =
  APPLICATION_STAGE_FILTER_OPTIONS.filter(
    ({ value }) => value !== ALL_FILTER_VALUE,
  );

export const ALL_JOBS_FILTER_OPTION: SelectOption = {
  value: ALL_FILTER_VALUE,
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

export const APPLICATION_RATING_MAX = 5;
