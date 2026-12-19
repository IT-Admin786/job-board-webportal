import type { ApiJob, JobSearchFilters } from "@/lib/schemas/jobs";

export type ExperienceLevel = "entry" | "mid" | "senior" | "executive";

export enum JobContractTypeEnum {
  FULL_TIME = "full_time",
  PART_TIME = "part_time",
  CONTRACT = "contract",
  TEMPORARY = "temporary",
  INTERNSHIP = "internship",
}

export enum JobLocationTypeEnum {
  REMOTE = "remote",
  ON_SITE = "on_site",
  HYBRID = "hybrid",
}

export enum JobPayCycleEnum {
  HOURLY = "hourly",
  DAILY = "daily",
  WEEKLY = "weekly",
  MONTHLY = "monthly",
  ANNUALLY = "annually",
  YEARLY = "yearly",
}

export enum JobSortByEnum {
  MOST_RELEVANT = "most_relevant",
  MOST_RECENT = "most_recent",
  HIGH_TO_LOW_SALARY = "high_to_low_salary",
}

export enum JobShowPayByEnum {
  HOURLY = "hourly",
  ANNUALLY = "annually",
}

export enum JobStatusEnum {
  PENDING = "pending",
  OPEN = "open",
  CLOSED = "closed",
  PAUSED = "paused",
}

export enum JobPerformanceSortByEnum {
  MOST_RECENT = "most_recent",
  MOST_APPLICANTS = "most_applicants",
  EXPIRING_SOON = "expiring_soon",
}

export type JobPerformanceQueryParams = BaseApiQueryParams & {
  status?: JobStatusEnum;
  sortBy?: JobPerformanceSortByEnum;
};

export enum JobApplicationStatusEnum {
  DRAFT = "draft",
  APPLIED = "applied",
  SHORTLISTED = "shortlisted",
  HIRED = "hired",
  REJECTED = "rejected",
}

/** `search` matches the candidate's name. */
export type RecentApplicantsQueryParams = BaseApiQueryParams & {
  jobId?: string;
  status?: JobApplicationStatusEnum;
};

export enum PreferredContactMethodEnum {
  EMAIL = "email",
  MOBILE = "mobile",
  BOTH = "both",
}

export enum ApplicantSortByEnum {
  APPLICATION_DATE = "application_date",
  CANDIDATE_NAME = "candidate_name",
  EXPERIENCE = "experience",
  CURRENT_STAGE = "current_stage",
}

/** The applicants API's rolling "Applied within" windows, ending now. */
export enum ApplicationDateFilterEnum {
  ANY = "any",
  LAST_3_DAYS = "last_3_days",
  LAST_7_DAYS = "last_7_days",
  LAST_14_DAYS = "last_14_days",
  LAST_30_DAYS = "last_30_days",
}

export enum SortOrderEnum {
  ASC = "ASC",
  DESC = "DESC",
}

/** Query values are strings, and a falsy value is dropped, so `false` is sent as "false". */
export type BooleanQueryParam = "true" | "false";

/** `search` matches the candidate's name or email; dates are "yyyy-MM-dd". */
export type ApplicantsQueryParams = BaseApiQueryParams & {
  jobId?: string;
  stage?: JobApplicationStatusEnum;
  location?: string;
  isAuthorizedToWork?: BooleanQueryParam;
  willingToRelocate?: BooleanQueryParam;
  minYearsOfExperience?: string;
  maxYearsOfExperience?: string;
  currentRole?: string;
  applicationDate?: ApplicationDateFilterEnum;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: ApplicantSortByEnum;
  sortOrder?: SortOrderEnum;
};

/** The applicants list filters, without sorting or paging. */
export type ApplicantFilterCountsQueryParams = Omit<
  ApplicantsQueryParams,
  "sortBy" | "sortOrder" | "page" | "limit"
>;

export interface SalaryRange {
  min: number;
  max: number;
  currency: string;
  period: "year" | "hour";
}

export interface JobLocation {
  city: string;
  region: string;
  country?: string;
  /** Distance label already computed for display, e.g. "2 miles away". */
  distanceLabel?: string;
  /** Relative coordinates (0–1) for the MapPlaceholder markers only. */
  mapX?: number;
  mapY?: number;
}

export interface JobSummary {
  id: string;
  title: string;
  companyName: string;
  companyLogoUrl?: string;
  location: JobLocation;
  jobType: JobContractTypeEnum;
  workMode: JobLocationTypeEnum;
  salary: SalaryRange;
  /** Human-readable posted time, e.g. "2 hours ago". */
  postedLabel: string;
  isEasyApply?: boolean;
  isSaved?: boolean;
}

export interface JobDetailSidebarFact {
  label: string;
  value: string;
}

export interface JobBreadcrumb {
  label: string;
  href?: string;
}

export interface JobSearchValues {
  keywords: string;
  category: string;
  location: string;
  radius: string;
}

export interface FilterOption {
  label: string;
  value: JobContractTypeEnum | JobLocationTypeEnum | string;
}

export interface FilterGroup {
  id: string;
  fieldKey: keyof Pick<
    JobFilters,
    "contractType" | "locationType" | "postedDateAfter"
  >;
  title: string;
  options: FilterOption[];
}

export type JobFilters = {
  contractType?: JobContractTypeEnum[] | null;
  locationType?: JobLocationTypeEnum[] | null;
  postedDateAfter?: Date | null;
  minSalary?: number | null;
  maxSalary?: number | null;
  payBy?: JobShowPayByEnum | null;
  sortBy?: JobSortByEnum | null;
};

export type AllJobFilters = JobFilters & JobSearchFilters;

export type AllJobFiltersQueryParams = Omit<
  AllJobFilters,
  "postedDateAfter"
> & { postedDateAfter?: string | null };

export interface JobMapMarker {
  id: string;
  label: string;
  /** Relative coordinates (0–1) within the map bounds. */
  x: number;
  y: number;
  jobTitle: string;
  companyName: string;
  salaryLabel: string;
  detailHref: string;
}

export interface JobDetail extends JobSummary {
  /** Company logo tint used behind the monogram when no image is supplied. */
  isCompanyVerified?: boolean;
  breadcrumb: JobBreadcrumb[];
  /** Plain-text paragraphs describing the role. */
  about: string[];
  responsibilities: string[];
  requirements: string[];
  preferredQualifications: string[];
  benefits: string[];
  workSchedule: string;
  workplaceSummary: string;
  aboutCompany: string;
  companyProfileHref?: string;
  experienceLevel: ExperienceLevel;
  skills: string[];
  /** Right-rail label/value facts, in display order. */
  sidebarFacts: JobDetailSidebarFact[];
  /** Headline salary string as designed, e.g. "$120,000 – $145,000/yr". */
  salaryHeadline: string;
  salaryCaption: string;
  applicantsLabel: string;
  similarJobs: ApiJob[];
}

export enum JobApplicationActivityTypeEnum {
  APPLIED = "applied",
  STATUS_CHANGED = "status_changed",
  REVIEWED = "reviewed",
  NOTE_ADDED = "note_added",
  NOTE_UPDATED = "note_updated",
  NOTE_DELETED = "note_deleted",
}

export type ApplicantActivitiesQueryParams = BaseApiQueryParams & {
  sortOrder?: SortOrderEnum;
};

export type ApplicantNotesQueryParams = BaseApiQueryParams & {
  sortOrder?: SortOrderEnum;
};

export interface ApplicantNotePayload extends Record<string, unknown> {
  note: string;
}

export type ApplicantDocumentsQueryParams = BaseApiQueryParams & {
  jobId?: string;
};

export interface ApplicantStatusPayload extends Record<string, unknown> {
  status: JobApplicationStatusEnum;
  remark?: string;
}
