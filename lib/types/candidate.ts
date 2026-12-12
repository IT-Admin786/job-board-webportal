import type { LucideIcon } from "lucide-react";

import type { FilterOptionEnum } from "./common";
import type { BadgeTone } from "./common-components";
import type {
  JobApplicationStatusEnum,
  JobContractTypeEnum,
  JobLocationTypeEnum,
} from "./job";

export enum OAuthScopeEnum {
  CONTACT = "contact",
  EMPLOYER = "employer",
}

export enum OAuthProviderEnum {
  GOOGLE = "google",
  LINKEDIN = "linkedin",
}

export interface PasswordRule {
  id: string;
  label: string;
  isMet: (password: string) => boolean;
}

/** A job seeker. Never referred to as an "employee". */
export interface Candidate {
  id: string;
  fullName: string;
  headline?: string;
  email: string;
  location?: string;
  avatarUrl?: string;
}

export interface CandidateDocument {
  id: string;
  /** Optional human title shown above the file name, e.g. a cover-letter name. */
  title?: string;
  fileName: string;
  /** Size already formatted for display, e.g. "245 KB". */
  sizeLabel: string;
  uploadedLabel: string;
  isPrimary?: boolean;
}

export enum ContactDocumentTypeEnum {
  RESUME = "RESUME",
  COVER_LETTER = "COVER_LETTER",
  CERTIFICATE = "CERTIFICATE",
  OTHER = "OTHER",
}

export interface ContactDocumentSection {
  type: ContactDocumentTypeEnum;
  title: string;
  emptyText: string;
  uploadLabel: string;
  uploadPath: string;
  uploadFieldName: string;
  accept: string;
  allowsMultiple: boolean;
}

export interface CandidateProfileFact {
  label: string;
  value: string;
}

export interface CandidateProfileChecklistItem {
  id: string;
  label: string;
  isComplete: boolean;
}

/** Overview content that no candidate API returns yet. */
export interface CandidateProfileOverviewPlaceholder {
  headline: string;
  location: string;
  contactFacts: CandidateProfileFact[];
  checklist: CandidateProfileChecklistItem[];
  skills: string[];
  experience: WorkExperience[];
  education: EducationEntry[];
  preferenceSummary: CandidateProfileFact[];
}

export interface WorkExperience {
  id: string;
  title: string;
  companyName: string;
  location?: string;
  startLabel: string;
  endLabel: string;
  isCurrent?: boolean;
  description?: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startLabel: string;
  endLabel: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issuedLabel?: string;
  expiresLabel?: string;
}

export interface JobPreferences {
  desiredTitles: string[];
  jobTypes: JobContractTypeEnum[];
  workModes: JobLocationTypeEnum[];
  desiredLocations: string[];
  openToRelocation: boolean;
  minSalaryLabel?: string;
  isSalaryNegotiable?: boolean;
  availableStartLabel?: string;
}

export enum EmailMobileTypeEnum {
  PERSONAL = "personal",
  WORK = "work",
  UNKNOWN = "unknown",
}

/** Statuses a candidate sees; drafts aren't applications yet. */
export type CandidateApplicationStatus = Exclude<
  JobApplicationStatusEnum,
  JobApplicationStatusEnum.DRAFT
>;

export type CandidateApplicationTabValue =
  CandidateApplicationStatus | FilterOptionEnum.ALL;

export interface CandidateApplicationTab {
  value: CandidateApplicationTabValue;
  label: string;
}

export interface CandidateApplicationStatusDisplay {
  label: string;
  tone: BadgeTone;
  icon: LucideIcon;
}

export type CandidateApplicationsQueryParams = Pick<
  BaseApiQueryParams,
  "page" | "limit"
> & {
  status?: CandidateApplicationStatus;
};

/** What a timeline step says; the employer's school name fills the description. */
export interface CandidateApplicationTimelineContent {
  title: string;
  getDescription: (schoolName: string) => string;
}
