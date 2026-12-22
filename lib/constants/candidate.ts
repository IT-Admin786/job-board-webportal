import {
  Award,
  Ban,
  Bell,
  CircleCheck,
  FileText,
  FolderOpen,
  Mail,
  Search,
  Settings,
  UserRound,
} from "lucide-react";

import type { CandidateProfileFormValues } from "@/lib/schemas";
import {
  ContactDocumentTypeEnum,
  FilterOptionEnum,
  JobApplicationStatusEnum,
  PreferredContactMethodEnum,
  type CandidateApplicationStatus,
  type CandidateApplicationStatusDisplay,
  type CandidateApplicationTab,
  type CandidateApplicationTimelineContent,
  type CandidateProfileFieldConfig,
  type ContactDocumentSection,
  type DashboardNavItem,
  type PasswordRule,
  type RadioOption,
} from "@/lib/types";
import { PATHS } from "./common";
import { DIGIT_REGEX, SPECIAL_CHARACTER_REGEX, UPPERCASE_REGEX } from "./regex";

export const PASSWORD_MIN_LENGTH = 8;

export const PASSWORD_RULES: PasswordRule[] = [
  {
    id: "length",
    label: `At least ${PASSWORD_MIN_LENGTH} characters`,
    isMet: (password) => password.length >= PASSWORD_MIN_LENGTH,
  },
  {
    id: "uppercase",
    label: "One uppercase letter",
    isMet: (password) => UPPERCASE_REGEX.test(password),
  },
  {
    id: "number",
    label: "One number",
    isMet: (password) => DIGIT_REGEX.test(password),
  },
  {
    id: "special",
    label: "One special character",
    isMet: (password) => SPECIAL_CHARACTER_REGEX.test(password),
  },
];

export const CANDIDATE_PROFILE_NAV_ITEMS: DashboardNavItem[] = [
  {
    label: "Profile Overview",
    href: PATHS.CANDIDATE.PROFILE_OVERVIEW,
    icon: UserRound,
  },
  {
    label: "Resume & Documents",
    href: PATHS.CANDIDATE.RESUME_AND_DOCUMENTS,
    icon: FileText,
  },
  {
    label: "Notifications",
    href: PATHS.CANDIDATE.NOTIFICATIONS,
    icon: Bell,
  },
  {
    label: "Settings",
    href: PATHS.CANDIDATE.SETTINGS,
    icon: Settings,
  },
];

export const CANDIDATE_PROFILE_API_PATH = "/candidate/profile";
export const CANDIDATE_EDUCATIONS_API_PATH = `${CANDIDATE_PROFILE_API_PATH}/education`;
export const CANDIDATE_CERTIFICATIONS_API_PATH = `${CANDIDATE_PROFILE_API_PATH}/certifications`;
export const CANDIDATE_EXPERIENCES_API_PATH = `${CANDIDATE_PROFILE_API_PATH}/experience`;

export const CANDIDATE_PROFILE_PHOTO_FIELD_NAME = "profileImage";

export const PROFILE_PHOTO_MIME_TYPES = ["image/jpeg", "image/png"];

export const PROFILE_PHOTO_ACCEPT = ".jpg,.jpeg,.png";

/** Colours of the profile completion ring, from the lowest tier up; a tier starts at its percent. */
export const PROFILE_COMPLETION_TONES = [
  {
    minPercent: 0,
    strokeClassName: "stroke-destructive",
    badgeClassName: "bg-destructive text-destructive-foreground",
  },
  {
    minPercent: 40,
    strokeClassName: "stroke-warning",
    badgeClassName: "bg-warning text-warning-foreground",
  },
  {
    minPercent: 80,
    strokeClassName: "stroke-success",
    badgeClassName: "bg-success text-success-foreground",
  },
];

export const CANDIDATE_CERTIFICATION_DATE_FIELDS: CandidateProfileFieldConfig<
  "issueDate" | "expirationDate"
>[] = [
  { name: "issueDate", label: "Issue Date" },
  { name: "expirationDate", label: "Expiration Date" },
];

export const CANDIDATE_EXPERIENCE_TEXT_FIELDS: CandidateProfileFieldConfig<
  "title" | "schoolName" | "employerName" | "employerCity" | "employerState"
>[] = [
  {
    name: "title",
    label: "Job Title",
    placeholder: "Science Teacher",
    required: true,
  },
  {
    name: "schoolName",
    label: "School Name",
    placeholder: "Campbell Elementary School",
    required: true,
  },
  {
    name: "employerName",
    label: "Employer",
    placeholder: "Campbell School District",
  },
  { name: "employerCity", label: "City" },
  { name: "employerState", label: "State" },
];

export const CANDIDATE_EXPERIENCE_DATE_FIELDS: CandidateProfileFieldConfig<
  "fromDate" | "toDate"
>[] = [
  { name: "fromDate", label: "Start Date" },
  { name: "toDate", label: "End Date" },
];

/** How many items a profile section lists before its "+X more" toggle. */
export const PROFILE_SECTION_VISIBLE_ITEM_COUNT = 2;

/** The editing target of a profile list while a new entry is being added. */
export const NEW_CANDIDATE_PROFILE_ENTRY = "new";

/** The candidate's location is the address the API saves under this label. */
export const CANDIDATE_HOME_ADDRESS_LABEL = "Home";

export const CONTACT_NAME_MIN_LENGTH = 2;

/** The API saves these together, so a change to one sends all three. */
export const CANDIDATE_LOCATION_FIELDS = [
  "city",
  "state",
  "zipCode",
] satisfies (keyof CandidateProfileFormValues)[];

export const CANDIDATE_PREFERRED_CONTACT_METHOD_OPTIONS: RadioOption[] = [
  { value: PreferredContactMethodEnum.EMAIL, label: "Email" },
  { value: PreferredContactMethodEnum.MOBILE, label: "Phone" },
  { value: PreferredContactMethodEnum.BOTH, label: "Email and Phone" },
];

export const CONTACT_DOCUMENTS_QUERY_KEY = ["contact-documents"];

export const CONTACT_DOCUMENTS_LIMIT = 100;

/** Lets a loaded documents list be reused without an immediate refetch; changes invalidate it. */
export const CONTACT_DOCUMENTS_STALE_TIME_MS = 60 * 1000;

export const CONTACT_DOCUMENT_MAX_FILES = 5;

const RESUME_ACCEPT = ".pdf,.doc,.docx";

const DOCUMENT_AND_IMAGE_ACCEPT = ".pdf,.doc,.docx,.jpg,.jpeg,.png";

export const RESUME_DOCUMENT_SECTION: ContactDocumentSection = {
  type: ContactDocumentTypeEnum.RESUME,
  title: "Resume",
  description: "Your active resume is sent with every application.",
  icon: FileText,
  emptyText: "No resume uploaded yet.",
  emptyDescription:
    "Upload a PDF, DOC or DOCX file so employers can review your experience.",
  uploadLabel: "Upload Resume",
  uploadPath: "/contact-documents/resume",
  uploadFieldName: "resume",
  accept: RESUME_ACCEPT,
  allowsMultiple: false,
};

export const COVER_LETTER_DOCUMENT_SECTION: ContactDocumentSection = {
  type: ContactDocumentTypeEnum.COVER_LETTER,
  title: "Cover Letters",
  description: "Letters you can attach when you apply for a job.",
  icon: Mail,
  emptyText: "No cover letters added yet.",
  emptyDescription:
    "Add PDF, DOC or DOCX cover letters to personalise your applications.",
  uploadLabel: "Add Cover Letter",
  uploadPath: "/contact-documents/cover-letters",
  uploadFieldName: "coverLetters",
  accept: RESUME_ACCEPT,
  allowsMultiple: true,
};

export const CONTACT_DOCUMENT_SECTIONS: ContactDocumentSection[] = [
  RESUME_DOCUMENT_SECTION,
  COVER_LETTER_DOCUMENT_SECTION,
  {
    type: ContactDocumentTypeEnum.CERTIFICATE,
    title: "Certificates",
    description: "Licences and certifications that back up your profile.",
    icon: Award,
    emptyText: "No certificates uploaded yet.",
    emptyDescription:
      "Upload PDF, Word or image copies of your licences and certifications.",
    uploadLabel: "Add Certificate",
    uploadPath: "/contact-documents/certificates",
    uploadFieldName: "certificates",
    accept: DOCUMENT_AND_IMAGE_ACCEPT,
    allowsMultiple: true,
  },
  {
    type: ContactDocumentTypeEnum.OTHER,
    title: "Additional Documents",
    description: "Transcripts, references and other supporting files.",
    icon: FolderOpen,
    emptyText: "No additional documents uploaded.",
    emptyDescription:
      "Upload transcripts, references or other PDF, Word or image files.",
    uploadLabel: "Upload Document",
    uploadPath: "/contact-documents/documents",
    uploadFieldName: "documents",
    accept: DOCUMENT_AND_IMAGE_ACCEPT,
    allowsMultiple: true,
  },
];

export const CANDIDATE_APPLICATIONS_QUERY_KEY = ["candidate-applications"];

export const CANDIDATE_APPLICATION_STATUS_COUNTS_QUERY_KEY = [
  "candidate-application-status-counts",
];

export const CANDIDATE_APPLICATION_TABS: CandidateApplicationTab[] = [
  { value: FilterOptionEnum.ALL, label: "All" },
  { value: JobApplicationStatusEnum.APPLIED, label: "Submitted" },
  { value: JobApplicationStatusEnum.SHORTLISTED, label: "In Review" },
  { value: JobApplicationStatusEnum.HIRED, label: "Offer" },
  { value: JobApplicationStatusEnum.REJECTED, label: "Closed" },
];

/** Candidate-facing wording; "Rejected" is shown as "Closed". */
export const CANDIDATE_APPLICATION_STATUS_DISPLAY: Record<
  CandidateApplicationStatus,
  CandidateApplicationStatusDisplay
> = {
  [JobApplicationStatusEnum.APPLIED]: {
    label: "Submitted",
    tone: "neutral",
    icon: FileText,
  },
  [JobApplicationStatusEnum.SHORTLISTED]: {
    label: "In Review",
    tone: "info",
    icon: Search,
  },
  [JobApplicationStatusEnum.HIRED]: {
    label: "Offer Received",
    tone: "success",
    icon: CircleCheck,
  },
  [JobApplicationStatusEnum.REJECTED]: {
    label: "Closed",
    tone: "neutral",
    icon: Ban,
  },
};

export const CANDIDATE_APPLICATION_DETAILS_QUERY_KEY = [
  "candidate-application-details",
];

export const CANDIDATE_APPLICATION_SIMILAR_JOBS_QUERY_KEY = [
  "candidate-application-similar-jobs",
];

export const CANDIDATE_APPLICATION_SUBMITTED_STEP: CandidateApplicationTimelineContent =
  {
    title: "Application Submitted",
    getDescription: () => "Your application was received and confirmed.",
  };

export const CANDIDATE_APPLICATION_REVIEWED_STEP: CandidateApplicationTimelineContent =
  {
    title: "Application Viewed",
    getDescription: (schoolName) => `${schoolName} viewed your application.`,
  };

/** Timeline wording for the status an application moved to. */
export const CANDIDATE_APPLICATION_STATUS_STEPS: Record<
  CandidateApplicationStatus,
  CandidateApplicationTimelineContent
> = {
  [JobApplicationStatusEnum.APPLIED]: {
    title: "Moved Back to Submitted",
    getDescription: (schoolName) =>
      `Your application is back in ${schoolName}'s queue.`,
  },
  [JobApplicationStatusEnum.SHORTLISTED]: {
    title: "Application In Review",
    getDescription: (schoolName) =>
      `A recruiter at ${schoolName} is reviewing your application.`,
  },
  [JobApplicationStatusEnum.HIRED]: {
    title: "Offer Received",
    getDescription: (schoolName) => `${schoolName} has made you an offer.`,
  },
  [JobApplicationStatusEnum.REJECTED]: {
    title: "Application Closed",
    getDescription: (schoolName) =>
      `${schoolName} decided not to move forward with your application.`,
  },
};

export const CANDIDATE_APPLICATION_DECISION_STEP_ID = "decision";

export const CANDIDATE_APPLICATION_DECIDED_STATUSES: CandidateApplicationStatus[] =
  [JobApplicationStatusEnum.HIRED, JobApplicationStatusEnum.REJECTED];
