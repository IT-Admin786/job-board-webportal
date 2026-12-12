import {
  Ban,
  Bell,
  Briefcase,
  CircleCheck,
  FileText,
  GraduationCap,
  IdCard,
  Search,
  Settings,
  SlidersHorizontal,
  UserRound,
} from "lucide-react";

import {
  ContactDocumentTypeEnum,
  FilterOptionEnum,
  JobApplicationStatusEnum,
  type CandidateApplicationStatus,
  type CandidateApplicationStatusDisplay,
  type CandidateApplicationTab,
  type CandidateApplicationTimelineContent,
  type CandidateProfileOverviewPlaceholder,
  type ContactDocumentSection,
  type DashboardNavItem,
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

export const CANDIDATE_PROFILE_NAV_ITEMS: DashboardNavItem[] = [
  {
    label: "Profile Overview",
    href: PATHS.CANDIDATE.PROFILE_OVERVIEW,
    icon: UserRound,
  },
  { label: "Personal Information", icon: IdCard },
  {
    label: "Resume & Documents",
    href: PATHS.CANDIDATE.RESUME_AND_DOCUMENTS,
    icon: FileText,
  },
  { label: "Work Experience", icon: Briefcase },
  { label: "Education & Skills", icon: GraduationCap },
  { label: "Job Preferences", icon: SlidersHorizontal },
  { label: "Notifications", icon: Bell },
  { label: "Account Settings", icon: Settings },
];

export const CANDIDATE_PROFILE_OVERVIEW_PLACEHOLDER: CandidateProfileOverviewPlaceholder =
  {
    headline: "Senior Frontend Engineer",
    location: "Brooklyn, New York",
    contactFacts: [
      { label: "Location", value: "Brooklyn, NY 11201" },
      { label: "Preferred Contact", value: "Email" },
    ],
    checklist: [
      { id: "work", label: "Work History", isComplete: true },
      { id: "preferences", label: "Job Preferences", isComplete: false },
      { id: "skills", label: "Skills & expertise", isComplete: false },
    ],
    skills: [
      "React",
      "TypeScript",
      "Node.js",
      "GraphQL",
      "AWS",
      "Docker",
      "Figma",
      "Git",
    ],
    experience: [
      {
        id: "meridian",
        title: "Senior Frontend Engineer",
        companyName: "Meridian Labs",
        location: "Brooklyn, NY",
        startLabel: "Jan 2022",
        endLabel: "Present",
        description:
          "Led redesign of customer-facing dashboard using React and TypeScript. Mentored 3 junior developers. Reduced page load time by 40% through code splitting and lazy loading.",
      },
      {
        id: "cobalt",
        title: "Frontend Developer",
        companyName: "Cobalt Systems",
        location: "Manhattan, NY",
        startLabel: "Mar 2019",
        endLabel: "Dec 2021",
        description:
          "Built and maintained a component library serving 12 product teams.",
      },
      {
        id: "startuphub",
        title: "Junior Developer",
        companyName: "StartupHub",
        location: "Brooklyn, NY",
        startLabel: "Jun 2018",
        endLabel: "Feb 2019",
        description: "Developed features for a SaaS analytics platform.",
      },
    ],
    education: [
      {
        id: "nyu",
        institution: "New York University",
        degree: "B.S. Computer Science",
        startLabel: "Sep 2015",
        endLabel: "May 2019",
      },
      {
        id: "laguardia",
        institution: "LaGuardia Community College",
        degree: "Associate of Science",
        startLabel: "Sep 2015",
        endLabel: "May 2017",
      },
    ],
    preferenceSummary: [
      { label: "Job Category", value: "Technology" },
      { label: "Job Type", value: "Full-time" },
      { label: "Work Mode", value: "Hybrid / Remote" },
      { label: "Target Location", value: "Brooklyn, NY (25mi radius)" },
      { label: "Expected Salary", value: "$140k+ minimum" },
    ],
  };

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
