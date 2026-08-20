/** Status of an employer's job posting. */
export type EmployerJobStatus =
  | "active"
  | "paused"
  | "draft"
  | "expiring"
  | "closed";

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
