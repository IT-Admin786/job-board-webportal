import type {
  ApplicationReviewSection,
  EmployerQuestion,
  RadioOption,
} from "@/lib/types";
import { PreferredContactMethodEnum } from "@/lib/types/job-application";
import { capitalize, removeDelimiters } from "@/lib/utils";

export const PREFERRED_CONTACT_METHODS: RadioOption[] = [
  {
    value: PreferredContactMethodEnum.EMAIL,
    label: capitalize(
      removeDelimiters(PreferredContactMethodEnum.EMAIL.toLowerCase()),
    ),
  },
  {
    value: PreferredContactMethodEnum.PHONE,
    label: capitalize(
      removeDelimiters(PreferredContactMethodEnum.PHONE.toLowerCase()),
    ),
  },
  {
    value: PreferredContactMethodEnum.BOTH,
    label: capitalize(
      removeDelimiters(PreferredContactMethodEnum.BOTH.toLowerCase()),
    ),
  },
];

export const EMPLOYER_QUESTIONS: EmployerQuestion[] = [
  {
    id: "react-experience",
    prompt: "How many years of professional React experience do you have?",
    type: "select",
    options: [
      { value: "less-than-1", label: "Less than 1 year" },
      { value: "1-2", label: "1–2 years" },
      { value: "3-4", label: "3–4 years" },
      { value: "5-plus", label: "5+ years" },
    ],
  },
  {
    id: "office-attendance",
    prompt:
      "Are you able to work from the Brooklyn office three days per week?",
    type: "single-choice",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
      { value: "discuss", label: "I need to discuss accommodations" },
    ],
  },
  {
    id: "work-authorization",
    prompt: "Are you legally authorized to work in the United States?",
    type: "single-choice",
    options: [
      { value: "yes", label: "Yes" },
      { value: "no", label: "No" },
    ],
    helper: "Northstar Labs is an E-Verify employer",
  },
  {
    id: "desired-salary",
    prompt: "What is your desired salary range?",
    type: "salary-range",
    optional: true,
    helper:
      "This information will not be shared with the employer until you choose to disclose it.",
  },
];

export const APPLICATION_REVIEW_SECTIONS: ApplicationReviewSection[] = [
  {
    id: "contact",
    title: "Contact Information",
    rows: [
      { label: "Full Name", value: "Jordan Mitchell" },
      { label: "Email", value: "jordan.mitchell@email.com" },
      { label: "Phone", value: "(555) 234-5678" },
      { label: "Location", value: "New York, NY" },
      { label: "Preferred Contact", value: "Email" },
    ],
  },
  {
    id: "resume",
    title: "Resume & Documents",
    rows: [
      { label: "Resume", value: "Jordan_Mitchell_Resume_2025.pdf" },
      { label: "Cover Letter", value: "Not provided" },
      { label: "Portfolio", value: "Not provided" },
    ],
  },
  {
    id: "questions",
    title: "Employer Questions",
    rows: [
      { label: "React Experience", value: "5+ years" },
      { label: "Office Attendance", value: "Yes" },
      { label: "Work Authorization", value: "Yes" },
      { label: "Desired Salary", value: "$120,000 – $145,000" },
    ],
  },
];

export const APPLICATION_PRIVACY_NOTICE =
  "Your application will be shared with Northstar Labs. Your information will be processed in accordance with Rolenaro's Privacy Policy and Northstar Labs' Applicant Privacy Notice. You may withdraw your application at any time.";
