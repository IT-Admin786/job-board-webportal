import type { ApiJob } from "@/lib/schemas/jobs";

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
  YEARLY = "yearly",
}

export interface JobCategory {
  jobCategoryId: string;
  name: string;
  deactivatedAt?: string | null;
  imageURL?: string | null;
}

export interface JobCardJob {
  jobId: string;
  slug: string;
  title: string;
  contractType?: JobContractTypeEnum | null;
  locationType?: JobLocationTypeEnum | null;
  minPay?: number | null;
  maxPay?: number | null;
  doNotDisclosePay?: boolean | null;
  postedOn?: string | null;
}

export interface JobDetailCategory {
  name: string;
}

export interface JobDetailAddress {
  city: string;
  stateCode: string;
}

export interface JobDetailSchool {
  name: string;
  logoUrl?: string | null;
  website?: string | null;
}

export interface JobDetailViewJob {
  slug: string;
  title: string;
  contractType?: JobContractTypeEnum | null;
  locationType?: JobLocationTypeEnum | null;
  minPay?: number | null;
  maxPay?: number | null;
  doNotDisclosePay?: boolean | null;
  postedOn?: string | null;
  description?: string | null;
  responsibilities?: string | null;
  requirements?: string | null;
  workSchedule?: string | null;
  benefits?: string | null;
  applyFromUrl?: string | null;
  category?: JobDetailCategory | null;
  address?: JobDetailAddress | null;
  school?: JobDetailSchool | null;
  similarJobs: JobCardJob[];
  applicantsCount: number;
}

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
  id: string;
  label: string;
  checked?: boolean;
}

export interface FilterGroup {
  id: string;
  title: string;
  options: FilterOption[];
}

export interface ActiveFilter {
  id: string;
  label: string;
}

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
