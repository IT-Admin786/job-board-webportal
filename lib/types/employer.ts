import type { LucideIcon } from "lucide-react";
import type { Route } from "next";

import type { ApiEmployerDashboardSummary } from "@/lib/schemas";
import type { SelectOption } from "./common-components";
import type {
  ApplicantSortByEnum,
  JobApplicationStatusEnum,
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

export interface ApplicationResumeExperience {
  id: string;
  title: string;
  companyName: string;
  periodLabel: string;
  highlights: string[];
}

export interface ApplicationResumeEducation {
  id: string;
  degree: string;
  institution: string;
  graduatedLabel: string;
}

export interface ApplicationScreeningAnswer {
  id: string;
  question: string;
  answer: string;
  meetsRequirement?: boolean;
}

export interface ApplicationTeamNote {
  id: string;
  author: string;
  createdAt: string;
  content: string;
}

export interface ApplicationActivity {
  id: string;
  title: string;
  /** Who or what caused it, e.g. "by Sarah Chen". */
  detail: string;
  createdAt: string;
}

export interface ApplicationMatchCriterion {
  id: string;
  label: string;
  isMet: boolean;
}

/** Everything an employer sees when reviewing one application. */
export interface EmployerApplicationDetail {
  jobApplicationId: string;
  firstName: string;
  lastName: string;
  headline: string;
  location?: string;
  experienceLabel?: string;
  /** Out of 5. */
  rating?: number;
  status: JobApplicationStatusEnum;
  job: { jobId: string; title: string };
  appliedAt: string;
  source: string;
  assignedTo?: string;
  email: string;
  phone?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  experience: ApplicationResumeExperience[];
  education: ApplicationResumeEducation[];
  screeningAnswers: ApplicationScreeningAnswer[];
  teamNotes: ApplicationTeamNote[];
  activity: ApplicationActivity[];
  matchPercent: number;
  matchCriteria: ApplicationMatchCriterion[];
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
