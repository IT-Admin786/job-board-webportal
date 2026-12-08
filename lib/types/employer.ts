import type { LucideIcon } from "lucide-react";
import type { Route } from "next";

import type {
  ApiEmployerDashboardSummary,
  ApiJobPerformance,
} from "@/lib/schemas";
import type { SelectOption } from "./common-components";
import type {
  ApplicantSortByEnum,
  JobPerformanceSortByEnum,
  JobStatusEnum,
  SortOrderEnum,
} from "./job";

/** A link in the employer console sidebar. */
export interface EmployerNavItem {
  label: string;
  href: Route;
  icon: LucideIcon;
}

/** A headline count on the employer dashboard, read from the summary API. */
export interface EmployerDashboardStat {
  key: keyof ApiEmployerDashboardSummary;
  label: string;
  icon: LucideIcon;
  /** Background and text color of the icon circle. */
  iconClassName: string;
}

/** Status of an employer's job posting. */
export type EmployerJobStatus =
  "active" | "paused" | "draft" | "expiring" | "closed";

/** A row in the employer's job-performance table. */
export interface EmployerJobRow {
  id: string;
  title: string;
  location: string;
  status: EmployerJobStatus;
  /** Metrics already formatted for display; "—" when not applicable. */
  viewsLabel: string;
  applicantsLabel: string;
  conversionLabel: string;
  postedLabel: string;
  expiresLabel: string;
}

/** A stage in the applicant review pipeline (kanban + filters). */
export type ApplicantStage =
  | "applied"
  | "screening"
  | "phone-interview"
  | "interview"
  | "offer"
  | "hired"
  | "rejected";

/** A candidate who applied to one of the employer's jobs. Never an "employee". */
export interface Applicant {
  id: string;
  fullName: string;
  currentRole?: string;
  avatarUrl?: string;
  appliedForTitle: string;
  appliedForJobId?: string;
  appliedLabel: string;
  stage: ApplicantStage;
  /** Team member reviewing this applicant, or undefined when unassigned. */
  assignedTo?: string;
  /** Already-formatted match score, e.g. "92%". */
  matchLabel?: string;
}

/** One item in the employer profile-completion checklist. */
export interface EmployerChecklistItem {
  id: string;
  label: string;
  isComplete: boolean;
}

/** A "Sort by" choice on the applications list. */
export interface ApplicantSortOption extends SelectOption {
  value: string;
  sortBy: ApplicantSortByEnum;
  sortOrder: SortOrderEnum;
}

/** Filters set in the applications filter drawer. */
export interface ApplicationFilters {
  jobId: string;
  stage: string;
  location: string;
  dateFrom?: Date;
  dateTo?: Date;
}

/** One requirement checked when scoring how well an applicant matches a job. */
export interface MatchCriterion {
  id: string;
  label: string;
  isMet: boolean;
}

/** Filters set in the employer jobs filter drawer. */
export interface EmployerJobFilters {
  status: string;
}

/** The employer jobs list state that is kept in the URL query params. */
export interface EmployerJobsSearchState {
  search: string;
  filters: EmployerJobFilters;
  sortBy: JobPerformanceSortByEnum;
  page: number;
}

/** Query params written to the URL by the employer jobs list; null removes one. */
export type EmployerJobsQueryParams = {
  search?: string | null;
  status?: string | null;
  sortBy?: JobPerformanceSortByEnum | null;
  page?: number | null;
};

/** A "Sort by" choice on the employer jobs list. */
export interface EmployerJobSortOption extends SelectOption {
  value: JobPerformanceSortByEnum;
}

/** A row action that moves one of the employer's jobs to another status. */
export interface JobStatusTransition {
  label: string;
  icon: LucideIcon;
  status: JobStatusEnum;
  /** Destructive transitions are confirmed before they run. */
  isDestructive?: boolean;
}

/** The fields of a job the employer job row actions need. */
export type EmployerJobActionTarget = Pick<
  ApiJobPerformance,
  "jobId" | "title" | "slug" | "status" | "school"
>;

export interface UseEmployerJobActionsOptions {
  /** View, Preview, View Applicants and Edit; off where the page already shows them. */
  showNavigationActions?: boolean;
}
