import {
  EmployerApplicationDetail,
  JobApplicationStatusEnum,
} from "@/lib/types";

/**
 * Placeholder for the application detail page until the backend exposes
 * GET /employer/jobs/applicants/:jobApplicationId.
 */
export const SAMPLE_EMPLOYER_APPLICATION_DETAIL: EmployerApplicationDetail = {
  jobApplicationId: "",
  firstName: "Jordan",
  lastName: "Mitchell",
  headline: "Frontend Developer at PixelCraft",
  location: "New York, NY",
  experienceLabel: "6 years experience",
  rating: 5,
  status: JobApplicationStatusEnum.APPLIED,
  job: { jobId: "", title: "Senior Frontend Engineer" },
  appliedAt: "2025-07-22T14:34:00.000Z",
  source: "Rolenaro Search",
  assignedTo: "Sarah Chen",
  email: "jordan.mitchell@email.com",
  phone: "(555) 234-5678",
  linkedinUrl: "https://linkedin.com/in/jordanmitchell",
  portfolioUrl: "https://jordanm.dev",
  experience: [
    {
      id: "experience-pixelcraft",
      title: "Frontend Developer",
      companyName: "PixelCraft",
      periodLabel: "Jan 2022 – Present · 3 yrs",
      highlights: [
        "Led the successful migration of flagship platform to React 18 and Next.js.",
        "Built and maintained the internal Tailwind-based design system component library.",
        "Optimized build times and app bundles, boosting overall page performance by 40%.",
      ],
    },
    {
      id: "experience-techstart",
      title: "Junior Developer",
      companyName: "TechStart Inc",
      periodLabel: "Jun 2019 – Dec 2021 · 2.5 yrs",
      highlights: [
        "Collaborated on frontend features using modern TypeScript and modular CSS.",
        "Wrote reliable unit and integration tests achieving 90%+ total coverage.",
      ],
    },
  ],
  education: [
    {
      id: "education-nyu",
      degree: "B.S. Computer Science",
      institution: "New York University",
      graduatedLabel: "Graduated 2019",
    },
  ],
  screeningAnswers: [
    {
      id: "screening-react",
      question: "How many years of work experience do you have with React?",
      answer: "6 years",
      meetsRequirement: true,
    },
    {
      id: "screening-office",
      question:
        "Are you comfortable working in our Brooklyn office 3 days a week?",
      answer: "Yes",
      meetsRequirement: true,
    },
    {
      id: "screening-authorization",
      question: "Do you have authorized legal status to work in the US?",
      answer: "Yes",
      meetsRequirement: true,
    },
    {
      id: "screening-salary",
      question: "What is your desired salary?",
      answer: "$120,000 – $140,000",
    },
  ],
  teamNotes: [
    {
      id: "note-sarah",
      author: "Sarah Chen",
      createdAt: "2025-07-22T15:15:00.000Z",
      content:
        "Strong React portfolio. Component library work at PixelCraft is very relevant to our DevFlow frontend. Recommend moving to technical interview.",
    },
    {
      id: "note-mike",
      author: "Mike Torres",
      createdAt: "2025-07-22T10:30:00.000Z",
      content:
        "Initial screen went well. Good communication, clearly passionate about developer tools. Years of exp match our needs.",
    },
  ],
  activity: [
    {
      id: "activity-moved",
      title: "Moved to Reviewing",
      detail: "by Sarah Chen",
      createdAt: "2025-07-22T15:15:00.000Z",
    },
    {
      id: "activity-note",
      title: "Note added",
      detail: "by Mike Torres",
      createdAt: "2025-07-22T10:30:00.000Z",
    },
    {
      id: "activity-received",
      title: "Application received",
      detail: "via Rolenaro Search",
      createdAt: "2025-07-22T14:34:00.000Z",
    },
  ],
  matchPercent: 87,
  matchCriteria: [
    {
      id: "match-react",
      label: "React experience: 6 yrs (req: 5+)",
      isMet: true,
    },
    { id: "match-location", label: "Location: NYC area", isMet: true },
    {
      id: "match-authorization",
      label: "Work authorization: Yes",
      isMet: true,
    },
    {
      id: "match-salary",
      label: "Salary: $120-140k (budget: $120-145k)",
      isMet: false,
    },
  ],
};
