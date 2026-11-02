import { Briefcase, LayoutDashboard, TriangleAlert, Users } from "lucide-react";

import {
  BadgeTone,
  EmployerDashboardStat,
  EmployerNavItem,
  JobApplicationStatusEnum,
  JobStatusEnum,
} from "@/lib/types";
import { PATHS } from "./common";

export const EMPLOYER_SIGN_UP_STATS = [
  "50K+ Active Candidates",
  "12K+ Companies",
  "95% Satisfaction",
];

export const EMPLOYER_TESTIMONIAL = {
  quote:
    "Rolenaro helped us fill 12 teaching roles in just 6 weeks. The verified employer badge made a real difference in candidate trust.",
  author: "Sarah Chen, Director of Talent",
  organization: "Northstar Academy",
};

export const EMPLOYER_ROLE = "employer";

export const EMPLOYER_DOB_MAX_AGE_IN_YEARS = 100;

export const OTP_LENGTH = 6;

export const OTP_RESEND_COOLDOWN_IN_SECONDS = 60;

export const EMPLOYER_CONSOLE_LABEL = "Rolenaro for Employers";

export const EMPLOYER_NAV_ITEMS: EmployerNavItem[] = [
  {
    label: "Dashboard",
    href: PATHS.EMPLOYER.DASHBOARD,
    icon: LayoutDashboard,
  },
];

export const EMPLOYER_DASHBOARD_STATS: EmployerDashboardStat[] = [
  {
    key: "activeJobs",
    label: "Active Jobs",
    icon: Briefcase,
    iconClassName: "bg-primary-subtle text-primary",
  },
  {
    key: "totalApplicants",
    label: "Total Applicants",
    icon: Users,
    iconClassName:
      "bg-accent-purple-subtle text-accent-purple-subtle-foreground",
  },
  {
    key: "expiringSoon",
    label: "Expiring Soon",
    icon: TriangleAlert,
    iconClassName: "bg-warning-subtle text-warning-subtle-foreground",
  },
];

export const DASHBOARD_JOB_PERFORMANCE_LIMIT = 6;

export const JOB_PERFORMANCE_COLUMNS = [
  "Job Title",
  "Status",
  "Applicants",
  "Posted",
  "Expires",
];

export const JOB_STATUS_LABELS: Record<JobStatusEnum, string> = {
  [JobStatusEnum.OPEN]: "Active",
  [JobStatusEnum.PENDING]: "Pending",
  [JobStatusEnum.PAUSED]: "Paused",
  [JobStatusEnum.CLOSED]: "Closed",
};

export const JOB_STATUS_TONE: Record<JobStatusEnum, BadgeTone> = {
  [JobStatusEnum.OPEN]: "success",
  [JobStatusEnum.PENDING]: "info",
  [JobStatusEnum.PAUSED]: "neutral",
  [JobStatusEnum.CLOSED]: "neutral",
};

export const DASHBOARD_RECENT_APPLICANTS_LIMIT = 5;

export const RECENT_APPLICANTS_COLUMNS = [
  "Candidate",
  "Applied For",
  "Date",
  "Stage",
];

export const APPLICATION_STATUS_LABELS: Record<
  JobApplicationStatusEnum,
  string
> = {
  [JobApplicationStatusEnum.DRAFT]: "Draft",
  [JobApplicationStatusEnum.APPLIED]: "Applied",
  [JobApplicationStatusEnum.SHORTLISTED]: "Shortlisted",
  [JobApplicationStatusEnum.HIRED]: "Hired",
  [JobApplicationStatusEnum.REJECTED]: "Rejected",
};

export const APPLICATION_STATUS_TONE: Record<
  JobApplicationStatusEnum,
  BadgeTone
> = {
  [JobApplicationStatusEnum.DRAFT]: "neutral",
  [JobApplicationStatusEnum.APPLIED]: "neutral",
  [JobApplicationStatusEnum.SHORTLISTED]: "info",
  [JobApplicationStatusEnum.HIRED]: "success",
  [JobApplicationStatusEnum.REJECTED]: "danger",
};
