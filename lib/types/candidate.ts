import type { Route } from "next";

import type { JobContractTypeEnum, JobLocationTypeEnum } from "./job";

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

export interface CandidateProfileNavItem {
  id: string;
  label: string;
  href?: Route;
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
