import type { Route } from "next";

import { PATHS } from "@/lib/constants/common";
import type { LegalRelatedDocument, LegalSection } from "@/lib/types";

export const LEGAL_DRAFT_NOTICE =
  "Draft content — legal review required. This document contains placeholder language.";

export const LEGAL_LAST_UPDATED =
  "Last updated: October 24, 2026 [placeholder] · Effective: October 24, 2026 [placeholder]";

export const PRIVACY_POLICY_INTRO =
  "This Privacy Policy explains how HireScope collects, uses, and protects your personal information when you use our job-board platform.";

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    title: "Information We Collect",
    body: "We collect information you provide directly to us when creating a candidate or employer profile, uploading resumes, or submitting application forms. This may include your name, email address, physical location, phone number, work history, and any files or documents you choose to link or upload to our system.",
  },
  {
    title: "How We Use Information",
    body: "We use the collected information to match qualified candidates with local employment opportunities, facilitate easy application submission, and provide verification audits. We do not sell your personal data. All information processing is conducted solely to optimize the geographic search functions of the HireScope job marketplace.",
  },
  {
    title: "Candidate Information",
    body: "Candidates can build comprehensive profiles detailing their experience, preferred travel distance, ZIP code, and categories of interest. Your profile remains confidential. Personal contact details are only shared with specific employers when you perform an 'Easy Apply' action.",
  },
  {
    title: "Employer Information",
    body: "We collect business registration details, billing addresses, and employer representative contact credentials during our mandatory verification protocol. This ensures all entities publishing active jobs within local communities are verified and compliant with our community standards.",
  },
  {
    title: "Applications and Uploaded Documents",
    body: "When you upload resumes, cover letters, or portfolio links, these documents are parsed and securely stored using encrypted AWS storage endpoints. You maintain complete ownership of these documents. You can update, replace, or completely delete any file at any time from your account preferences dashboard.",
  },
  {
    title: "Location Data and Distance-Based Search",
    body: "HireScope relies heavily on distance-based search parameters (such as 'Within 25 miles') to help candidates find work close to their homes. We store coordinates or ZIP code lookups to run geographic radial queries, but we never track your live real-time continuous background coordinates without permission.",
  },
  {
    title: "Cookies & Analytics",
    body: "We use essential cookies to maintain secure active user sessions and non-essential analytical scripts to measure overall search marketplace traffic. You can adjust your cookie settings at any time by accessing the Cookie Preferences link in the footer of our website.",
  },
  {
    title: "Information Sharing",
    body: "We only share your candidate metrics with employers you choose. We do not engage in cross-site behavioral targeting or aggregate data broker sharing. Information may be disclosed to comply with lawful subpoenas or verified regulatory requests if mandated under state or federal jurisdiction.",
  },
  {
    title: "Data Retention",
    body: "We retain personal credentials and application logs as long as your candidate or employer account remains active to provide continuous platform access. Inactive profiles with zero logged sessions for over 24 consecutive months are automatically scheduled for archival and eventual permanent deletion.",
  },
  {
    title: "Your Choices and Controls",
    body: "You have complete control over personalized notifications, daily email digests, and visibility preferences within your profile tab. You can opt out of any marketing or job-alert campaign instantly by clicking the unsubscribe link present in each automated email dispatch.",
  },
  {
    title: "Account Deletion",
    body: "You can permanently delete your HireScope account at any time. This action triggers an automated deletion request across all our search databases. Following deletion, your profile, resumes, and application histories are completely purged from active storage within 30 business days.",
  },
  {
    title: "Security",
    body: "We employ rigorous administrative, physical, and technical safeguards including SSL encryption, database firewalls, and continuous vulnerability scans. While we take industry-standard measures to keep your data secure, no digital transmission channel can ever be guaranteed as 100% immune from breach.",
  },
  {
    title: "Children's Privacy",
    body: "HireScope is strictly designed for adult job seekers and professional employers. We do not knowingly collect information from children under the age of 16. If we discover that a user under 16 has established a profile, we will immediately terminate the account and purge their associated database records.",
  },
  {
    title: "Regional Privacy Rights",
    body: "Depending on your location (e.g. California CCPA/CPRA, Europe GDPR), you may have specific rights regarding access, deletion, and portability. We provide equal compliance globally. You can submit formal data access requests easily by emailing our dedicated data protection desk.",
  },
  {
    title: "Policy Updates",
    body: "We periodically revise this Privacy Policy to reflect changing product features or legislative compliance mandates. Any major changes will be announced via system-wide notifications or direct email alerts to all registered job seekers and verified employers.",
  },
  {
    title: "Contact Information",
    body: "If you have any questions, concerns, or requests regarding this policy, please reach out to our privacy compliance team. Email: [support@example.com] [placeholder] · Address: 100 Community Way, San Francisco, CA 94107",
  },
];

export const PRIVACY_POLICY_RELATED_DOCUMENTS: LegalRelatedDocument[] = [
  {
    title: "Terms of Service",
    description:
      "Read the general terms and conditions governing the use of the HireScope job board platform by candidates and employers.",
    href: PATHS.TERMS,
  },
  {
    title: "Cookie Policy",
    description:
      "Understand how we leverage essential, functional, and analytical cookies to deliver geographic and performance diagnostics.",
    href: "#" as Route,
  },
  {
    title: "Accessibility",
    description:
      "Our commitment to maintaining a digital job marketplace that is accessible to everyone, compliant with WCAG standards.",
    href: "#" as Route,
  },
];

export const TERMS_OF_SERVICE_INTRO =
  "These Terms of Service govern your use of HireScope and all related services provided by our platform.";

export const TERMS_OF_SERVICE_SECTIONS: LegalSection[] = [
  {
    title: "Acceptance of Terms",
    body: "By accessing or using HireScope, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this platform.",
  },
  {
    title: "Platform Description",
    body: "HireScope is a job marketplace platform connecting job seekers with employers in local communities. We provide tools for posting jobs, submitting applications, and managing hiring workflows. We are not an employment agency and do not guarantee employment outcomes.",
  },
  {
    title: "User Accounts",
    body: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account. We reserve the right to terminate accounts that violate these terms.",
  },
  {
    title: "Candidate Responsibilities",
    body: "Candidates must provide accurate, truthful information in their profiles and applications. You agree not to misrepresent your qualifications, experience, or identity. Submitting false information may result in immediate account termination and potential legal liability.",
  },
  {
    title: "Employer Responsibilities",
    body: "Employers must post only genuine, lawful job opportunities. Job listings must not discriminate on the basis of race, gender, religion, national origin, disability, or any other protected class. Employers are responsible for compliance with all applicable employment laws.",
  },
  {
    title: "Content Standards",
    body: "All content posted on HireScope must be accurate, lawful, and not misleading. We reserve the right to remove any content that violates our community standards without prior notice. Users retain ownership of their content but grant HireScope a license to display it on the platform.",
  },
  {
    title: "Prohibited Activities",
    body: "You may not use HireScope to scrape data, send spam, distribute malware, or engage in fraudulent activities. Automated access to the platform without written permission is prohibited. Any attempt to circumvent platform security measures will result in immediate account termination.",
  },
  {
    title: "Intellectual Property",
    body: "The HireScope platform, including its design, code, and content, is protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works from our platform without express written permission.",
  },
  {
    title: "Payment and Billing",
    body: "Paid plans are billed in advance on a monthly or annual basis. All fees are non-refundable except as expressly stated in our Refund Policy. We reserve the right to modify pricing with 30 days' notice to existing subscribers.",
  },
  {
    title: "Limitation of Liability",
    body: "HireScope shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of the platform. Our total liability to you for any claims shall not exceed the amount you paid to us in the 12 months preceding the claim.",
  },
  {
    title: "Disclaimer of Warranties",
    body: "HireScope is provided 'as is' without any warranty of any kind. We do not warrant that the platform will be uninterrupted, error-free, or free of viruses or other harmful components. Your use of the platform is at your own risk.",
  },
  {
    title: "Third-Party Services",
    body: "HireScope may integrate with third-party services and websites. We are not responsible for the content, privacy practices, or terms of service of these third parties. Your interactions with third-party services are governed by their respective terms.",
  },
  {
    title: "Termination",
    body: "We reserve the right to suspend or terminate your account at any time for violations of these terms. Upon termination, your right to use the platform ceases immediately. We may retain certain information as required by law or for legitimate business purposes.",
  },
  {
    title: "Governing Law",
    body: "These Terms of Service shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions. Any disputes shall be resolved through binding arbitration in San Francisco, California.",
  },
  {
    title: "Changes to Terms",
    body: "We reserve the right to modify these Terms of Service at any time. Material changes will be communicated via email or prominent notice on the platform at least 30 days before taking effect. Continued use of the platform after changes constitutes acceptance.",
  },
  {
    title: "Contact Us",
    body: "If you have questions about these Terms of Service, please contact our legal team. Email: [legal@example.com] [placeholder] · Address: 100 Community Way, San Francisco, CA 94107",
  },
];

export const TERMS_OF_SERVICE_RELATED_DOCUMENTS: LegalRelatedDocument[] = [
  {
    title: "Privacy Policy",
    description:
      "Read our full privacy policy explaining how we collect and use your data.",
    href: PATHS.PRIVACY,
  },
  {
    title: "Cookie Policy",
    description:
      "Understand how we use cookies and similar tracking technologies on our platform.",
    href: "#" as Route,
  },
  {
    title: "Accessibility Statement",
    description: "Our commitment to making HireScope accessible to all users.",
    href: "#" as Route,
  },
];
