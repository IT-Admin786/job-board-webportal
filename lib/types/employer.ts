import type { LucideIcon } from "lucide-react";

import type {
  ApiEmployerDashboardSummary,
  ApiJobPerformance,
  EmployerProfileFormValues,
  EmployerSchoolFormValues,
} from "@/lib/schemas";
import type { BadgeTone, SelectOption } from "./common-components";
import type {
  ApplicantSortByEnum,
  ApplicationDateFilterEnum,
  JobApplicationStatusEnum,
  JobPerformanceSortByEnum,
  JobStatusEnum,
  SortOrderEnum,
} from "./job";
import type { ProfilePayload } from "./profile";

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
  isAuthorizedToWork?: boolean;
  willingToRelocate?: boolean;
  minYearsOfExperience?: number;
  maxYearsOfExperience?: number;
  currentRole?: string;
  applicationDate?: ApplicationDateFilterEnum;
  /** A custom range from the URL; the drawer only offers `applicationDate` windows. */
  dateFrom?: Date;
  dateTo?: Date;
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

/** How an entry in the applicant's activity history is marked. */
export interface ApplicantActivityDisplay {
  icon: LucideIcon;
  tone: BadgeTone;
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

/** Entered in the reject applicant dialog. */
export interface RejectionDetails {
  reason: string;
  explanation?: string;
  /** Saved as a team note, visible to the hiring team only. */
  internalNote?: string;
}

/** A stage change made on the applicant review screen. */
export interface StatusChangeResult {
  isSuccess: boolean;
  jobApplicationId: string;
  from: JobApplicationStatusEnum;
  to: JobApplicationStatusEnum;
  rejection?: RejectionDetails;
  isNoteSaveFailed?: boolean;
  /** Read back after a failed save; undefined when it couldn't be confirmed. */
  currentStatus?: JobApplicationStatusEnum;
}

/** Undo of a stage change: `busy` when another change is still saving. */
export interface UndoStatusChangeResult {
  outcome: "undone" | "busy" | "failed";
  currentStatus?: JobApplicationStatusEnum;
}

/** What has been picked in the applicant filter drawer but not applied yet. */
export interface ApplicantFilterDraft {
  location: string;
  workAuthorization: string;
  relocation: string;
  experience: [number, number];
  currentRole: string;
  appliedWithin: string;
}

/** The stages an applicant can be moved between; drafts aren't submitted yet. */
export type ApplicantReviewStage = Exclude<
  JobApplicationStatusEnum,
  JobApplicationStatusEnum.DRAFT
>;

export interface ReviewAction {
  label: string;
  onClick: () => void;
}

export enum ApplicantFilterFieldKindEnum {
  TEXT = "text",
  SELECT = "select",
  RANGE = "range",
}

export interface ApplicantTextFilterField {
  kind: ApplicantFilterFieldKindEnum.TEXT;
  key: "currentRole";
  label: string;
  placeholder: string;
  helperText?: string;
}

export interface ApplicantSelectFilterField {
  kind: ApplicantFilterFieldKindEnum.SELECT;
  key: "location" | "workAuthorization" | "relocation" | "appliedWithin";
  label: string;
  /** Empty for options loaded from the API, such as locations. */
  options: SelectOption[];
}

/** Applicants per dropdown option, keyed by the option's lowercase value. */
export type ApplicantFilterOptionCounts = Partial<
  Record<ApplicantSelectFilterField["key"], Record<string, number>>
>;

export interface ApplicantRangeFilterField {
  kind: ApplicantFilterFieldKindEnum.RANGE;
  key: "experience";
  label: string;
  /** The slider bounds and their label, e.g. "0 years — 20+ years". */
  bounds: [number, number];
  boundsLabel: string;
  helperText?: string;
}

/** A field of the applicant filter drawer; `key` is the `ApplicantFilterDraft` value it edits. */
export type ApplicantFilterField =
  | ApplicantTextFilterField
  | ApplicantSelectFilterField
  | ApplicantRangeFilterField;

export interface ApplicantFilterSection {
  key: string;
  label: string;
  fields: ApplicantFilterField[];
}

export enum EmployerProfileEditSectionEnum {
  INTRO = "intro",
  ABOUT = "about",
  BASIC_INFORMATION = "basic-information",
  SCHOOL = "school",
}

/** PUT /employer body: only the changed fields, an emptied one sent as `null`. */
export type UpdateEmployerAccountPayload =
  ProfilePayload<EmployerProfileFormValues>;

/** PUT employer school body: only the changed fields. */
export type UpdateEmployerSchoolPayload =
  ProfilePayload<EmployerSchoolFormValues>;
