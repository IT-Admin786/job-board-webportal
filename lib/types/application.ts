import { SelectOption } from "./common-components";

export type ApplicationStatus =
  | "submitted"
  | "under-review"
  | "interview"
  | "offer"
  | "rejected"
  | "withdrawn";

export interface ApplicationSummary {
  id: string;
  jobTitle: string;
  companyName: string;
  companyLogoUrl?: string;
  location: string;
  appliedLabel: string;
  status: ApplicationStatus;
  /** e.g. "2 hours ago"; shown in the applications list and dashboard. */
  lastUpdatedLabel?: string;
}

/** A single stage in the employer-side applicant pipeline. */
export interface PipelineStage {
  id: string;
  label: string;
  count: number;
}

/** One event in a candidate's application timeline (Application Detail). */
export interface ApplicationTimelineStep {
  id: string;
  title: string;
  /** Absolute timestamp, e.g. "Oct 28, 2025 at 2:34 PM"; omitted while pending. */
  timestampLabel?: string;
  description?: string;
  state: "complete" | "current" | "pending";
}

export type EmployerQuestionType = "select" | "single-choice" | "salary-range";

/** One question an employer asks every applicant during the Questions step. */
export interface EmployerQuestion {
  id: string;
  prompt: string;
  type: EmployerQuestionType;
  options?: SelectOption[];
  helper?: string;
  optional?: boolean;
}

export interface ApplicationReviewRow {
  label: string;
  value: string;
}

/** One summarized section shown on the Review step, e.g. Contact Information. */
export interface ApplicationReviewSection {
  id: string;
  title: string;
  rows: ApplicationReviewRow[];
}
