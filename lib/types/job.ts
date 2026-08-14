export type JobType =
  | "full-time"
  | "part-time"
  | "contract"
  | "internship"
  | "temporary";

export type WorkMode = "onsite" | "hybrid" | "remote";

export type ExperienceLevel = "entry" | "mid" | "senior" | "executive";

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
  jobType: JobType;
  workMode: WorkMode;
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
  similarJobs: JobSummary[];
}
