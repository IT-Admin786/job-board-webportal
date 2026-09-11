import type { ApiJob } from "@/lib/schemas/jobs";
import {
  JobContractTypeEnum,
  JobLocationTypeEnum,
  JobPayCycleEnum,
  type JobDetail,
} from "@/lib/types";

type JobRecord = Omit<JobDetail, "similarJobs">;

const JOB_RECORDS: JobRecord[] = [
  {
    id: "data-scientist-notion",
    title: "Data Scientist",
    companyName: "Notion",
    postedLabel: "2 hours ago",
    location: {
      city: "San Francisco",
      region: "CA",
      distanceLabel: "1.8 mi",
      mapX: 0.42,
      mapY: 0.35,
    },
    jobType: JobContractTypeEnum.FULL_TIME,
    workMode: JobLocationTypeEnum.HYBRID,
    isEasyApply: true,
    salary: { min: 130000, max: 175000, currency: "$", period: "year" },
    experienceLevel: "senior",
    breadcrumb: [
      { label: "Find Jobs", href: "/jobs" },
      { label: "Data & Analytics", href: "/jobs?category=data" },
      { label: "Data Scientist" },
    ],
    salaryHeadline: "$130,000 – $175,000/yr",
    salaryCaption: "Full-time position",
    applicantsLabel: "84 applicants",
    about: [
      "Notion is looking for a Data Scientist to help us understand how millions of people use Notion to organize their work and lives. You will partner with product, design, and engineering teams to turn usage data into decisions that shape the roadmap.",
    ],
    responsibilities: [
      "Design and analyze experiments that guide product decisions",
      "Build and maintain dashboards that track key product metrics",
      "Partner with engineering to instrument new features for measurement",
      "Communicate findings clearly to both technical and non-technical stakeholders",
      "Develop predictive models to inform growth and retention strategy",
    ],
    requirements: [
      "4+ years of experience in a data science or analytics role",
      "Strong proficiency in SQL and Python",
      "Experience designing and analyzing A/B tests",
      "Solid understanding of statistics and experimental design",
      "Excellent written and verbal communication skills",
    ],
    preferredQualifications: [
      "Experience with dbt, Snowflake, or a similar modern data stack",
      "Background working on consumer productivity products",
      "Familiarity with causal inference methods",
    ],
    benefits: [
      "Competitive salary and equity",
      "Comprehensive health, dental, and vision",
      "Flexible paid time off",
      "401(k) with company match",
      "Home office stipend",
    ],
    workSchedule:
      "This is a hybrid role. You will work from our San Francisco office Tuesday through Thursday, with the option to work remotely Monday and Friday. Core collaboration hours are 10:00 AM – 4:00 PM PT.",
    workplaceSummary: "three days per week at the San Francisco office.",
    aboutCompany:
      "Notion builds a connected workspace where teams organize their notes, docs, and projects. Founded in 2016, we are a fast-growing team serving millions of users worldwide, from individuals to large enterprises.",
    companyProfileHref: "/companies/notion",
    skills: ["SQL", "Python", "Experimentation", "Statistics"],
    sidebarFacts: [
      { label: "Employment Type", value: "Full-time" },
      { label: "Work Mode", value: "Hybrid (3 days onsite)" },
      { label: "Experience Level", value: "Senior (4+ years)" },
      { label: "Category", value: "Data & Analytics" },
      { label: "Application Deadline", value: "Open until filled" },
      { label: "Employer Response", value: "Usually within 2 days" },
    ],
  },
  {
    id: "senior-product-designer-figma",
    title: "Senior Product Designer",
    companyName: "Figma",
    postedLabel: "1 day ago",
    location: {
      city: "San Francisco",
      region: "CA",
      distanceLabel: "3.1 mi",
      mapX: 0.58,
      mapY: 0.52,
    },
    jobType: JobContractTypeEnum.FULL_TIME,
    workMode: JobLocationTypeEnum.REMOTE,
    salary: { min: 140000, max: 180000, currency: "$", period: "year" },
    isCompanyVerified: true,
    experienceLevel: "senior",
    breadcrumb: [
      { label: "Find Jobs", href: "/jobs" },
      { label: "Product Design", href: "/jobs?category=product-design" },
      { label: "Senior Product Designer" },
    ],
    salaryHeadline: "$140,000 – $180,000/yr",
    salaryCaption: "Full-time position",
    applicantsLabel: "162 applicants",
    about: [
      "Figma is looking for a Senior Product Designer to help shape the future of collaborative design tools. You will own end-to-end design for key surfaces of the product, working closely with engineering and research to ship work used by millions of designers.",
    ],
    responsibilities: [
      "Lead design for a core product area from concept through launch",
      "Partner with research to validate design decisions with real users",
      "Give and solicit feedback in regular design critiques",
      "Contribute to and evolve Figma's design system",
      "Mentor other designers on craft and process",
    ],
    requirements: [
      "5+ years of product design experience at a software company",
      "A portfolio demonstrating strong interaction and visual design skills",
      "Experience designing complex, data-dense interfaces",
      "Comfort working directly in Figma at a high level of craft",
      "Strong collaboration skills with engineering and product partners",
    ],
    preferredQualifications: [
      "Experience designing developer tools or creative software",
      "Background contributing to a design system at scale",
      "Familiarity with front-end implementation constraints",
    ],
    benefits: [
      "Competitive salary and equity",
      "Comprehensive health, dental, and vision",
      "Unlimited paid time off",
      "401(k) with company match",
      "Annual learning and development budget",
      "Home office stipend",
    ],
    workSchedule:
      "This is a fully remote role. Core collaboration hours are 10:00 AM – 2:00 PM PT to overlap with the rest of the design team; outside of that you can work the hours that suit you best.",
    workplaceSummary: "fully remote, with quarterly in-person team offsites.",
    aboutCompany:
      "Figma builds collaborative interface design tools used by design and engineering teams around the world. We believe great products are built by teams, not individuals, and our own tools reflect that belief.",
    companyProfileHref: "/companies/figma",
    skills: ["Interaction Design", "Design Systems", "Figma", "Prototyping"],
    sidebarFacts: [
      { label: "Employment Type", value: "Full-time" },
      { label: "Work Mode", value: "Remote" },
      { label: "Experience Level", value: "Senior (5+ years)" },
      { label: "Category", value: "Product Design" },
      { label: "Application Deadline", value: "Open until filled" },
      { label: "Employer Response", value: "Usually within 3 days" },
    ],
  },
  {
    id: "frontend-engineer-stripe",
    title: "Frontend Engineer",
    companyName: "Stripe",
    postedLabel: "3 days ago",
    location: {
      city: "San Francisco",
      region: "CA",
      distanceLabel: "2.4 mi",
      mapX: 0.3,
      mapY: 0.65,
    },
    jobType: JobContractTypeEnum.FULL_TIME,
    workMode: JobLocationTypeEnum.ON_SITE,
    isEasyApply: true,
    salary: { min: 135000, max: 165000, currency: "$", period: "year" },
    isCompanyVerified: true,
    experienceLevel: "mid",
    breadcrumb: [
      { label: "Find Jobs", href: "/jobs" },
      { label: "Engineering", href: "/jobs?category=engineering" },
      { label: "Frontend Engineer" },
    ],
    salaryHeadline: "$135,000 – $165,000/yr",
    salaryCaption: "Full-time position",
    applicantsLabel: "203 applicants",
    about: [
      "Stripe is looking for a Frontend Engineer to help build the interfaces that millions of businesses use to run their payments infrastructure. You will work on high-traffic, high-trust surfaces where craft, performance, and correctness all matter.",
    ],
    responsibilities: [
      "Build and maintain user-facing features across the Stripe Dashboard",
      "Collaborate with design and backend engineers to ship end-to-end features",
      "Write well-tested, maintainable TypeScript and React code",
      "Participate in code review and help raise the team's engineering bar",
      "Investigate and fix production issues affecting merchants",
    ],
    requirements: [
      "3+ years of professional experience building web applications",
      "Strong proficiency in JavaScript/TypeScript and React",
      "Experience with automated testing practices",
      "Attention to detail when working on user-facing, revenue-critical surfaces",
      "Comfort collaborating closely with design and backend teams",
    ],
    preferredQualifications: [
      "Experience working on fintech or other high-trust products",
      "Familiarity with accessibility best practices",
      "Experience with GraphQL or similar API layers",
    ],
    benefits: [
      "Competitive salary and equity",
      "Comprehensive health, dental, and vision",
      "401(k) with company match",
      "Commuter benefits",
      "Wellness and gym reimbursement",
    ],
    workSchedule:
      "This is an onsite role based out of our San Francisco office, Monday through Friday. Core collaboration hours are 9:00 AM – 5:00 PM PT.",
    workplaceSummary: "five days per week at the San Francisco office.",
    aboutCompany:
      "Stripe builds economic infrastructure for the internet, helping companies of every size accept payments and manage their businesses online. Our engineering teams focus on reliability, security, and craft.",
    companyProfileHref: "/companies/stripe",
    skills: ["React", "TypeScript", "Testing", "Accessibility"],
    sidebarFacts: [
      { label: "Employment Type", value: "Full-time" },
      { label: "Work Mode", value: "Onsite" },
      { label: "Experience Level", value: "Mid Level (3+ years)" },
      { label: "Category", value: "Engineering" },
      { label: "Application Deadline", value: "Open until filled" },
      { label: "Employer Response", value: "Usually within 1 day" },
    ],
  },
  {
    id: "marketing-manager-airbnb",
    title: "Marketing Manager",
    companyName: "Airbnb",
    postedLabel: "5 days ago",
    location: {
      city: "San Francisco",
      region: "CA",
      distanceLabel: "4.6 mi",
      mapX: 0.68,
      mapY: 0.28,
    },
    jobType: JobContractTypeEnum.FULL_TIME,
    workMode: JobLocationTypeEnum.HYBRID,
    salary: { min: 110000, max: 140000, currency: "$", period: "year" },
    experienceLevel: "senior",
    breadcrumb: [
      { label: "Find Jobs", href: "/jobs" },
      { label: "Marketing", href: "/jobs?category=marketing" },
      { label: "Marketing Manager" },
    ],
    salaryHeadline: "$110,000 – $140,000/yr",
    salaryCaption: "Full-time position",
    applicantsLabel: "97 applicants",
    about: [
      "Airbnb is looking for a Marketing Manager to lead campaigns that help hosts and guests discover what makes Airbnb unique. You will own strategy and execution for a portfolio of campaigns from brief through launch and analysis.",
    ],
    responsibilities: [
      "Develop and execute integrated marketing campaigns",
      "Partner with creative, media, and analytics teams to bring campaigns to life",
      "Own campaign budgets and report on performance against goals",
      "Present campaign results and recommendations to senior stakeholders",
      "Stay current on marketing trends across the travel and hospitality industry",
    ],
    requirements: [
      "5+ years of experience in marketing or brand management",
      "Track record of leading integrated campaigns end-to-end",
      "Strong analytical skills and comfort working with campaign performance data",
      "Excellent written and verbal communication skills",
      "Experience managing budgets and external agency partners",
    ],
    preferredQualifications: [
      "Experience marketing a consumer marketplace or travel product",
      "Background working with global or multi-market campaigns",
      "Familiarity with brand tracking and marketing mix modeling",
    ],
    benefits: [
      "Competitive salary and equity",
      "Comprehensive health, dental, and vision",
      "Annual travel and experiences credit",
      "401(k) with company match",
      "Paid parental leave",
    ],
    workSchedule:
      "This is a hybrid role. You will work from our San Francisco office Monday and Wednesday, with flexibility to work remotely the rest of the week. Core collaboration hours are 9:00 AM – 3:00 PM PT.",
    workplaceSummary: "two days per week at the San Francisco office.",
    aboutCompany:
      "Airbnb helps people belong anywhere through a global community of hosts and guests. Our marketing team tells that story to millions of people across every market we operate in.",
    companyProfileHref: "/companies/airbnb",
    skills: ["Campaign Strategy", "Brand Marketing", "Analytics"],
    sidebarFacts: [
      { label: "Employment Type", value: "Full-time" },
      { label: "Work Mode", value: "Hybrid (2 days onsite)" },
      { label: "Experience Level", value: "Senior (5+ years)" },
      { label: "Category", value: "Marketing" },
      { label: "Application Deadline", value: "Open until filled" },
      { label: "Employer Response", value: "Usually within 4 days" },
    ],
  },
];

/** Mock data has no real API response behind it, so posted dates are unknown here. */
function toApiJob(job: JobRecord): ApiJob {
  return {
    jobId: job.id,
    title: job.title,
    contractType: job.jobType,
    locationType: job.workMode,
    minPay: job.salary.min,
    maxPay: job.salary.max,
    doNotDisclosePay: false,
    paymentCycle:
      job.salary.period === "hour"
        ? JobPayCycleEnum.HOURLY
        : JobPayCycleEnum.YEARLY,
    postedOn: null,
    featured: true,
  };
}

const JOBS: JobDetail[] = JOB_RECORDS.map((job) => ({
  ...job,
  similarJobs: JOB_RECORDS.filter((other) => other.id !== job.id).map(
    toApiJob,
  ),
}));

export function getJobs(): ApiJob[] {
  return JOBS.map(toApiJob);
}

export function getJobById(jobId: string): JobDetail | undefined {
  return JOBS.find((job) => job.id === jobId);
}
