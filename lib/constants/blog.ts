import type {
  BlogArticle,
  BlogCategory,
  BlogPostSection,
  BlogRelatedJob,
  SelectOption,
} from "@/lib/types";

export const BLOG_AUTHOR_NAME = "Hire Scope";

export const BLOG_TOTAL_ARTICLES = 196;

export const BLOG_TOTAL_PAGES = 33;

export const BLOG_CATEGORIES: BlogCategory[] = [
  { label: "All", count: 196, slug: "" },
  { label: "Career Tips", count: 54, slug: "career-tips" },
  { label: "School Districts", count: 31, slug: "school-districts" },
  { label: "Special Education", count: 82, slug: "special-education" },
  { label: "Employer Insights", count: 18, slug: "employer-insights" },
  { label: "Job Market", count: 14, slug: "job-market" },
  { label: "Certifications", count: 24, slug: "certifications" },
];

export const BLOG_SORT_OPTIONS: SelectOption[] = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "popular", label: "Most Popular" },
];

export const BLOG_POPULAR_TAGS = [
  "#relocation",
  "#california",
  "#iep",
  "#sped",
  "#certification",
  "#paraprofessional",
  "#school-district",
  "#job-tips",
  "#hiring",
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "daily-tasks-intervention-specialist",
    category: "Career Tips",
    categoryTone: "info",
    readTimeInMinutes: 14,
    title:
      "Daily Tasks for Intervention Specialist: Responsibilities, IEP Duties",
    excerpt:
      "A practical look at student support, IEP planning, and the daily responsibilities that help intervention speciali…",
    tags: ["#iep", "#intervention", "#sped"],
    date: "Oct 6, 2026",
  },
  {
    slug: "special-education-paid-relocation-jobs",
    category: "Special Education",
    categoryTone: "success",
    readTimeInMinutes: 9,
    title: "Special Education Paid Relocation Jobs",
    excerpt:
      "Explore how employer-dependent relocation packages can support your next move and what to ask before ac…",
    tags: ["#relocation", "#teacher-jobs", "#sped"],
    date: "Oct 3, 2026",
  },
  {
    slug: "relocation-assistance-special-education-california",
    category: "School Districts",
    categoryTone: "warning",
    readTimeInMinutes: 10,
    title: "Relocation Assistance for Special Education Teachers in California",
    excerpt:
      "Compare moving support, district expectations, and credential requirements when considering a teaching r…",
    tags: ["#relocation", "#california", "#districts"],
    date: "Sep 30, 2026",
  },
  {
    slug: "special-education-teacher-gears-california",
    category: "Career Tips",
    categoryTone: "info",
    readTimeInMinutes: 9,
    title: "Special Education Teacher Gears in California",
    excerpt:
      "Prepare for the classroom with useful teaching tools, planning resources, and everyday essentials for Califor…",
    tags: ["#california", "#classroom", "#sped"],
    date: "Sep 25, 2026",
  },
  {
    slug: "best-books-special-education-teachers",
    category: "Certifications",
    categoryTone: "accent",
    readTimeInMinutes: 9,
    title: "Best Books for Special Education Teachers in California",
    excerpt:
      "Build your professional reading list with resources on inclusive instruction, behavior support, and effective IE…",
    tags: ["#books", "#certification", "#sped"],
    date: "Sep 24, 2026",
  },
  {
    slug: "current-opportunities-special-education-2026",
    category: "Job Market",
    categoryTone: "warning",
    readTimeInMinutes: 7,
    title:
      "Current Opportunities: Special Education Teacher in California | 2026–27 Jobs",
    excerpt:
      "Plan your next career step with a guide to special education openings, district hiring timelines, and applic…",
    tags: ["#california", "#teacher-jobs", "#hiring"],
    date: "Sep 22, 2026",
  },
];

export const BLOG_POST_TABLE_OF_CONTENTS = [
  "Why Paid Relocation Jobs Appeal to Educators",
  "What Relocation Packages May Include",
  "Moving Expense Reimbursement",
  "Fixed Relocation Stipend",
  "Temporary Housing Support",
  "Travel Assistance",
  "How to Find Jobs with Relocation",
  "Questions to Ask Employers",
  "Related Opportunities",
];

export const BLOG_POST_SECTIONS: BlogPostSection[] = [
  {
    heading: "Why Special Education Paid Relocation Jobs Appeal to Educators",
    body: "Moving can open doors to a school community that fits your skills and professional goals. For special education educators, employer-supported relocation may reduce the upfront cost of a new role. Compare the support offered alongside caseload expectations, mentoring, compensation, and the local cost of living—not just the moving benefit.",
    list: [
      "Hiring movers",
      "Renting a truck",
      "Booking airfare",
      "Temporary lodging",
      "Credentialing expenses",
    ],
  },
  {
    heading: "What Relocation Packages May Include",
    body: "Packages vary by employer, role, and hiring needs. Ask for written terms covering eligible expenses, payment timing, spending limits, and any service or repayment conditions before making commitments.",
  },
  {
    heading: "Moving Expense Reimbursement",
    body: "Approved costs may be reimbursed after you submit receipts. Check limits, deadlines, and upfront expenses.",
  },
  {
    heading: "Fixed Relocation Stipend",
    body: "A set payment may offer flexibility. Confirm timing, tax treatment, and any service or repayment conditions.",
  },
  {
    heading: "Temporary Housing Support",
    body: "Short-term housing may ease your move. Ask about coverage length, booking rules, and out-of-pocket costs.",
  },
];

export const BLOG_POST_TAGS = [
  "#Relocation",
  "#special-education",
  "#california",
  "#teacher-jobs",
  "#paid-relocation",
];

export const BLOG_SHARE_CHANNELS = ["Twitter/X", "LinkedIn", "Facebook"];

export const BLOG_RELATED_JOBS: BlogRelatedJob[] = [
  {
    title: "Special Education Teacher — Elementary",
    company: "Lincoln USD",
    location: "Sacramento, CA",
    type: "Full-time",
    tag: "Relocation Assistance",
    salary: "$55k–$70k",
  },
  {
    title: "Speech-Language Pathologist",
    company: "San Francisco USD",
    location: "San Francisco, CA",
    type: "Full-time",
    tag: "Relocation Assistance",
    salary: "$72k–$88k",
  },
  {
    title: "Intervention Specialist",
    company: "Oakland USD",
    location: "Oakland, CA",
    type: "Full-time",
    salary: "$60k–$75k",
  },
];
