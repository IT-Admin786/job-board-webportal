import {
  ContactDocumentTypeEnum,
  type CandidateProfileNavItem,
  type ContactDocumentSection,
  type PasswordRule,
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

export const CANDIDATE_PROFILE_NAV_ITEMS: CandidateProfileNavItem[] = [
  { id: "overview", label: "Profile Overview" },
  { id: "personal", label: "Personal Information" },
  {
    id: "documents",
    label: "Resume & Documents",
    href: PATHS.CANDIDATE.RESUME_AND_DOCUMENTS,
  },
  { id: "experience", label: "Work Experience" },
  { id: "education", label: "Education & Skills" },
  { id: "preferences", label: "Job Preferences" },
  { id: "notifications", label: "Notifications" },
  { id: "settings", label: "Account Settings" },
];

export const CONTACT_DOCUMENTS_QUERY_KEY = ["contact-documents"];

export const CONTACT_DOCUMENTS_LIMIT = 100;

export const CONTACT_DOCUMENT_MAX_FILES = 5;

const RESUME_ACCEPT = ".pdf,.doc,.docx";

const DOCUMENT_AND_IMAGE_ACCEPT = ".pdf,.doc,.docx,.jpg,.jpeg,.png";

export const CONTACT_DOCUMENT_SECTIONS: ContactDocumentSection[] = [
  {
    type: ContactDocumentTypeEnum.RESUME,
    title: "Resume",
    emptyText: "No resume uploaded yet.",
    uploadLabel: "Upload Resume",
    uploadPath: "/contact-documents/resume",
    uploadFieldName: "resume",
    accept: RESUME_ACCEPT,
    allowsMultiple: false,
  },
  {
    type: ContactDocumentTypeEnum.COVER_LETTER,
    title: "Cover Letters",
    emptyText: "No cover letters added yet.",
    uploadLabel: "Add Cover Letter",
    uploadPath: "/contact-documents/cover-letters",
    uploadFieldName: "coverLetters",
    accept: RESUME_ACCEPT,
    allowsMultiple: true,
  },
  {
    type: ContactDocumentTypeEnum.CERTIFICATE,
    title: "Certificates",
    emptyText: "No certificates uploaded yet.",
    uploadLabel: "Add Certificate",
    uploadPath: "/contact-documents/certificates",
    uploadFieldName: "certificates",
    accept: DOCUMENT_AND_IMAGE_ACCEPT,
    allowsMultiple: true,
  },
  {
    type: ContactDocumentTypeEnum.OTHER,
    title: "Additional Documents",
    emptyText: "No additional documents uploaded.",
    uploadLabel: "Upload Document",
    uploadPath: "/contact-documents/documents",
    uploadFieldName: "documents",
    accept: DOCUMENT_AND_IMAGE_ACCEPT,
    allowsMultiple: true,
  },
];
