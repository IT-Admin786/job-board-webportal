import {
  Bell,
  Bookmark,
  BookOpen,
  Briefcase,
  Flag,
  HelpCircle,
  MessageSquare,
  Search,
  Shield,
  User,
} from "lucide-react";
import type { Route } from "next";

import type { FaqItem, HelpCategory, HelpSupportCard } from "@/lib/types";

export const HELP_AUDIENCE_TABS = ["Candidate Help", "Employer Help"];

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    icon: User,
    title: "Creating an Account",
    description:
      "Set up your candidate profile and preferences to start your journey.",
  },
  {
    icon: Search,
    title: "Searching for Jobs",
    description:
      "Find jobs by location, category, distance, and advanced filters.",
  },
  {
    icon: Bookmark,
    title: "Saving Jobs",
    description:
      "Bookmark jobs to review, organize, and apply at your convenience.",
  },
  {
    icon: Briefcase,
    title: "Applying for Jobs",
    description:
      "Submit applications and easily track your progress with employers.",
  },
  {
    icon: BookOpen,
    title: "Managing Applications",
    description:
      "View real-time status updates, history, and active communications.",
  },
  {
    icon: User,
    title: "Candidate Profile",
    description:
      "Edit your contact info, upload resumes, and showcase work experience.",
  },
  {
    icon: Bell,
    title: "Notifications & Alerts",
    description:
      "Configure personalized job alerts and continuous email preferences.",
  },
  {
    icon: Shield,
    title: "Privacy & Settings",
    description:
      "Manage your secure account credentials, data sharing, and visibility.",
  },
];

export const HELP_FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I search for jobs within 25 miles?",
    answer:
      "To find opportunities near you, navigate to the main job search bar. Type in your local city or ZIP code in the location field. Once the initial results populate, use the distance filter dropdown to choose 'Within 25 miles'. This automatically limits your results to local opportunities.",
  },
  {
    question: "How do I update my application?",
    answer:
      "You can update your application from your Applications dashboard. Find the relevant job, click on it, and select 'Edit Application' if the employer has not yet moved it past the initial review stage.",
  },
  {
    question: "How do I remove a saved job?",
    answer:
      "Navigate to your Saved Jobs list from your profile menu. Click the bookmark icon on any saved job card to remove it, or use the 'Remove' option in the job's action menu.",
  },
  {
    question: "How do I reset my password?",
    answer:
      "Click 'Sign In' at the top right of HireScope, then select 'Forgot Password'. Enter the email address associated with your account and we will instantly send you a secure verification link to safely reset your credentials.",
  },
  {
    question: "How does employer verification work?",
    answer:
      "Employers go through a multi-step verification process including email verification, company details validation, and identity confirmation. Verified employers display a blue checkmark badge on their profiles and job listings.",
  },
  {
    question: "How do I edit or close a job?",
    answer:
      "From your employer dashboard, navigate to the Jobs section. Click on the job you want to edit or close, then use the Edit or Close options in the job management panel.",
  },
  {
    question: "How do I review applicants?",
    answer:
      "In your employer dashboard, go to Applicants. You can filter by job, status, and date. Click any applicant card to view their full profile, resume, and application responses.",
  },
  {
    question: "Why is my job pending review?",
    answer:
      "New job listings are reviewed by our moderation team to ensure they meet community standards and are accurate. This usually takes 1–2 business hours. You will receive an email once your listing is approved.",
  },
];

export const HELP_SUPPORT_CARDS: HelpSupportCard[] = [
  {
    icon: MessageSquare,
    title: "Contact Support",
    description:
      "Send us a message and our support team will get back to you within 24 hours.",
    ctaLabel: "Send Message",
    href: "#" as Route,
  },
  {
    icon: Flag,
    title: "Report a Job",
    description:
      "Flag suspicious, incorrect, outdated, or inappropriate listings for moderation.",
    ctaLabel: "Report Listing",
    href: "#" as Route,
  },
  {
    icon: HelpCircle,
    title: "Employer Support",
    description:
      "Help with billing plans, job postings, or managing your verified company page.",
    ctaLabel: "Employer Desk",
    href: "#" as Route,
  },
];
