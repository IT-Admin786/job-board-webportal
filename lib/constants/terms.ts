import type { TermsQuickSummaryItem, TermsSection } from "@/lib/types";

export const TERMS_PDF_PATH = "/documents/terms-and-conditions.pdf";

export const TERMS_QUICK_SUMMARY: TermsQuickSummaryItem[] = [
  {
    label: "Acceptance",
    description: "Using Rolenaro means you agree to these Terms.",
  },
  {
    label: "Age limit",
    description: "You must be 16 or older to use Rolenaro.",
  },
  {
    label: "Notifications",
    description:
      "Application updates are always sent; you can opt out of recommendations and promotions.",
  },
  {
    label: "Your data",
    description:
      "We share applications with the employers you apply to and use activity data to improve Rolenaro.",
  },
  {
    label: "Disputes",
    description:
      "Disputes go to individual arbitration unless you opt out within 30 days.",
  },
];

export const TERMS_SECTIONS: TermsSection[] = [
  {
    id: "acceptance",
    title: "Acceptance of These Terms",
    summary:
      "By using Rolenaro, you agree to these Terms and our Privacy Policy.",
    paragraphs: [
      'These Terms and Conditions ("Terms") are a legally binding agreement between you and Rolenaro ("Rolenaro," "we," "us," or "our"). They govern your access to and use of the Rolenaro website, accounts, job listings, applications, notifications, and related services (together, the "Services").',
      "By creating an account, applying to a job, posting a job, or otherwise using the Services, you confirm that you have read, understood, and agree to these Terms and to our Privacy Policy. If you do not agree, do not use the Services.",
      'If you use the Services on behalf of a school, district, program, or other organization, you represent that you are authorized to accept these Terms on its behalf, and "you" includes that organization.',
    ],
  },
  {
    id: "eligibility",
    title: "Eligibility",
    summary:
      "You must be at least 16, and under-18s need a parent or guardian's consent.",
    paragraphs: [
      "You must be at least 16 years old to use the Services. If you are under 18, or under the age of majority where you live, you may use the Services only with the consent of a parent or legal guardian who agrees to these Terms.",
      "The Services are not directed to children under 13, and we do not knowingly collect personal information from them, in line with the Children's Online Privacy Protection Act (COPPA). If we learn that we have collected such information, we will delete it.",
      "You may not use the Services if you are barred from doing so under the laws of the United States or any other applicable jurisdiction, or if we have previously suspended or terminated your account.",
    ],
  },
  {
    id: "accounts",
    title: "Accounts and Security",
    summary:
      "Keep your account details accurate and your sign-in credentials private.",
    paragraphs: [
      "You agree to provide accurate, current, and complete information when you register and to keep it up to date. You are responsible for all activity under your account and for keeping your sign-in credentials and one-time passcodes confidential.",
      "Notify us immediately through our Contact page if you suspect unauthorized access to your account. We are not liable for losses caused by unauthorized use of your account that results from your failure to protect your credentials.",
    ],
  },
  {
    id: "candidates",
    title: "Terms for Candidates",
    summary:
      "We help you find jobs, but employers make hiring decisions, and we never charge you to apply.",
    paragraphs: [
      "Rolenaro is a job marketplace, not an employer, staffing agency, or employment agency. We do not guarantee that you will receive interviews, offers, or employment, and we are not a party to any employment relationship you form with an employer.",
      "When you apply to a job, you authorize us to share your application, profile, resume, documents, and answers to screening questions with that employer. Each employer handles your information under its own policies and is solely responsible for its hiring decisions.",
      "You are responsible for the accuracy of everything you submit. Do not include sensitive information, such as Social Security numbers, bank details, or medical information, in your profile or application unless an employer's verified process lawfully requires it.",
      "Rolenaro never charges candidates a fee to apply for a job. Report any employer that asks you for payment, banking details, or purchases as a condition of employment.",
    ],
  },
  {
    id: "employers",
    title: "Terms for Employers",
    summary:
      "Post real jobs, follow employment and anti-discrimination laws, and use candidate data only for hiring.",
    paragraphs: [
      "Employers must post only real, currently open positions that they are authorized to fill, and must describe each role, its pay, schedule, location, and requirements accurately. Employers are responsible for complying with all applicable pay transparency and job posting laws.",
      "Employers must comply with all federal, state, and local employment laws, including Title VII of the Civil Rights Act of 1964, the Americans with Disabilities Act (ADA), the Age Discrimination in Employment Act (ADEA), the Equal Pay Act, the Immigration Reform and Control Act, and applicable state equivalents. Job postings and hiring decisions must not discriminate on the basis of race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, genetic information, veteran status, or any other legally protected characteristic.",
      "Candidate information obtained through the Services may be used only to evaluate candidates for the specific roles they applied to. Employers may not sell it, use it for unrelated marketing, or share it with third parties except as needed for that hiring process. Any background check must comply with the Fair Credit Reporting Act (FCRA) and applicable state laws, including required disclosures and candidate authorization.",
      "Employers may not charge candidates any fee, require purchases, or collect financial information as a condition of applying or being hired.",
    ],
  },
  {
    id: "notifications",
    title: "Notifications and Communications",
    summary:
      "Application updates always reach you; job recommendations and promotions are optional.",
    paragraphs: [
      'In these Terms, a "notification" means any message we send you about the Services through any channel, including on-site notifications within your account, web push notifications in your browser, and email. By creating an account, you agree to receive notifications as described below.',
    ],
    points: [
      {
        title: "Application notifications",
        description:
          "Updates about your applications and job postings, such as confirmation that you applied, that an application was shortlisted, or that its status changed. These are transactional messages needed to provide the Services, so they cannot be fully turned off while your account is active, but you can manage the channels you receive them on where your settings allow.",
      },
      {
        title: "Job recommendation notifications",
        description:
          "Suggestions for jobs that may match your profile, preferences, location, and activity. You can ask us to stop sending them at any time through our Contact page.",
      },
      {
        title: "Data collection for employer and internal use",
        description:
          "We collect information about how you interact with the Services and our notifications, such as views, clicks, opens, and applications. We use it internally to operate, secure, and improve the Services, and we share relevant information with employers, such as application activity and job posting performance, to support their hiring. See the Data Collection and Use section for details.",
      },
      {
        title: "Promotional notifications",
        description:
          "Newsletters, product updates, offers, and other marketing messages. These are optional and you can opt out at any time through the unsubscribe link in every promotional email or through our Contact page. We honor email opt-out requests within 10 business days, as required by the CAN-SPAM Act. Opting out of promotional notifications does not stop application notifications.",
      },
    ],
  },
  {
    id: "web-push",
    title: "Web Push Notifications",
    summary:
      "Browser notifications are sent only with your permission, and you can turn them off any time.",
    paragraphs: [
      "We send web push notifications only after you grant permission in your browser. You can withdraw that permission at any time in your browser or device settings, and we will stop sending web push notifications to that browser. Delivery depends on your browser and device, so we cannot guarantee that any notification will arrive or arrive on time.",
    ],
  },
  {
    id: "electronic-communications",
    title: "Consent to Electronic Communications",
    summary:
      "We can send you legal notices electronically instead of on paper.",
    paragraphs: [
      "Under the Electronic Signatures in Global and National Commerce Act (E-SIGN Act), you agree that we may provide agreements, notices, disclosures, and other communications to you electronically, and that these satisfy any legal requirement that they be in writing. You may withdraw this consent by closing your account.",
    ],
  },
  {
    id: "data",
    title: "Data Collection and Use",
    summary:
      "We use your data to run Rolenaro and share applications with the employers you apply to.",
    paragraphs: [
      "We collect information you provide, such as your profile, resume, documents, application answers, and employer details, and information collected automatically, such as device, browser, log, and usage data, including through cookies and similar technologies.",
      "We use this information to provide and personalize the Services, match candidates with relevant jobs, deliver notifications, share applications and related activity with employers you apply to, produce aggregated or de-identified analytics for employers and for internal use, prevent fraud and abuse, and comply with the law.",
      "Our Privacy Policy explains in detail what we collect, how we use and share it, and how long we keep it. Depending on where you live, state privacy laws, such as the California Consumer Privacy Act as amended by the California Privacy Rights Act (CCPA/CPRA), may give you rights to know, access, correct, delete, or opt out of certain uses of your personal information. To exercise these rights, contact us through our Contact page. We will not discriminate against you for exercising them.",
    ],
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    summary:
      "Be honest, don't post fake jobs, and don't misuse the platform or other people's data.",
    paragraphs: ["You agree not to, and not to help anyone else to:"],
    points: [
      {
        title: "Misrepresent yourself",
        description:
          "Impersonate any person or organization, or provide false or misleading information in a profile, application, or job posting.",
      },
      {
        title: "Post fraudulent or unlawful content",
        description:
          "Post fake jobs, pyramid or multi-level marketing schemes, or content that is discriminatory, harassing, defamatory, obscene, or otherwise unlawful.",
      },
      {
        title: "Scrape or harvest data",
        description:
          "Use bots, scrapers, or other automated means to access the Services or collect data about jobs, candidates, or employers without our written permission.",
      },
      {
        title: "Interfere with the Services",
        description:
          "Probe, scan, or test the vulnerability of the Services, bypass security or rate limits, upload malware, or disrupt the Services for others.",
      },
      {
        title: "Send unsolicited messages",
        description:
          "Use information from the Services to send spam or marketing messages, or contact users for purposes other than a genuine hiring process.",
      },
    ],
  },
  {
    id: "user-content",
    title: "Your Content",
    summary:
      "You own what you upload, and you let us use it to run the Services.",
    paragraphs: [
      "You keep ownership of the content you submit, such as resumes, profiles, and job postings. You grant Rolenaro a non-exclusive, worldwide, royalty-free license to host, store, reproduce, display, and share that content as needed to operate, promote, and improve the Services, including sharing applications with the employers you apply to. This license ends when your content is deleted from the Services, except where it has been shared with an employer or must be kept for legal reasons.",
      "You represent that you have all the rights needed to submit your content and that it does not violate any law or anyone else's rights. We may remove any content that we believe violates these Terms.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    summary: "Rolenaro's name, design, and software belong to us.",
    paragraphs: [
      "The Services, including their design, software, text, graphics, logos, and the Rolenaro name, are owned by Rolenaro or its licensors and protected by U.S. and international copyright, trademark, and other laws. Except for the limited right to use the Services under these Terms, no rights are granted to you.",
      "If you believe content on the Services infringes your copyright, send a notice that meets the requirements of the Digital Millennium Copyright Act (17 U.S.C. § 512) through our Contact page. We will respond to valid notices and terminate repeat infringers where appropriate.",
    ],
  },
  {
    id: "third-parties",
    title: "Third-Party Services and Links",
    summary: "We are not responsible for websites and services we link to.",
    paragraphs: [
      "The Services may link to or integrate with third-party websites and services, including employer career pages. We do not control and are not responsible for their content, policies, or practices, and your use of them is at your own risk.",
    ],
  },
  {
    id: "disclaimers",
    title: "Disclaimers",
    summary: "We provide the Services as they are, without guarantees.",
    paragraphs: [
      'THE SERVICES ARE PROVIDED "AS IS" AND "AS AVAILABLE," WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.',
      "Rolenaro does not verify, endorse, or guarantee any job posting, employer, candidate, or user content, and does not guarantee that the Services will be uninterrupted, secure, or error-free. You are responsible for your own interactions and decisions with other users.",
    ],
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    summary: "Our liability to you is limited as far as the law allows.",
    paragraphs: [
      "TO THE FULLEST EXTENT PERMITTED BY LAW, ROLENARO AND ITS AFFILIATES, OFFICERS, EMPLOYEES, AND AGENTS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, EXEMPLARY, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, DATA, EMPLOYMENT OPPORTUNITIES, OR GOODWILL, ARISING FROM OR RELATED TO THE SERVICES.",
      "TO THE FULLEST EXTENT PERMITTED BY LAW, OUR TOTAL LIABILITY FOR ANY CLAIM ARISING FROM OR RELATED TO THE SERVICES WILL NOT EXCEED THE GREATER OF ONE HUNDRED U.S. DOLLARS (US$100) OR THE AMOUNT YOU PAID US IN THE 12 MONTHS BEFORE THE CLAIM AROSE.",
      "Some states do not allow the exclusion or limitation of certain warranties or damages, so some of the above may not apply to you.",
    ],
  },
  {
    id: "indemnification",
    title: "Indemnification",
    summary: "If your actions cause a claim against us, you cover the costs.",
    paragraphs: [
      "You agree to defend, indemnify, and hold harmless Rolenaro and its affiliates, officers, employees, and agents from any claims, damages, losses, and expenses, including reasonable attorneys' fees, arising from your content, your use of the Services, your violation of these Terms, or your violation of any law or the rights of a third party.",
    ],
  },
  {
    id: "termination",
    title: "Suspension and Termination",
    summary:
      "You can leave any time, and we can suspend accounts that break these Terms.",
    paragraphs: [
      "You may close your account at any time. We may suspend or terminate your access to the Services, or remove your content, at any time if we reasonably believe you have violated these Terms or the law, or to protect users or the Services.",
      "Sections that by their nature should survive termination, including Your Content, Intellectual Property, Disclaimers, Limitation of Liability, Indemnification, and Dispute Resolution, will survive.",
    ],
  },
  {
    id: "dispute-resolution",
    title: "Dispute Resolution and Arbitration",
    summary:
      "Disputes are settled one-on-one in arbitration, not in court or class actions, unless you opt out.",
    paragraphs: [
      "Please read this section carefully. It affects your legal rights.",
      "Before filing a claim, you agree to contact us through our Contact page and try to resolve the dispute informally for at least 30 days.",
      "If the dispute is not resolved, you and Rolenaro agree that it will be resolved by final and binding individual arbitration administered by the American Arbitration Association under its Consumer Arbitration Rules, and governed by the Federal Arbitration Act. Either party may instead bring an individual claim in small claims court, and either party may seek injunctive relief in court for the misuse of intellectual property.",
      "YOU AND ROLENARO WAIVE ANY RIGHT TO A JURY TRIAL AND AGREE THAT CLAIMS MAY BE BROUGHT ONLY IN AN INDIVIDUAL CAPACITY, AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY CLASS, COLLECTIVE, OR REPRESENTATIVE PROCEEDING.",
      "You may opt out of this arbitration agreement by sending us written notice through our Contact page within 30 days of first accepting these Terms. Opting out does not affect any other part of these Terms.",
    ],
  },
  {
    id: "governing-law",
    title: "Governing Law",
    summary: "Delaware and U.S. federal law apply to these Terms.",
    paragraphs: [
      "These Terms are governed by the Federal Arbitration Act, applicable U.S. federal law, and the laws of the State of Delaware, without regard to its conflict-of-law rules. For any dispute not subject to arbitration, you and Rolenaro agree to the exclusive jurisdiction of the state and federal courts located in Delaware.",
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    summary:
      "We will tell you before material changes to these Terms take effect.",
    paragraphs: [
      "We may update these Terms from time to time. When we do, we will post the updated Terms on this page, and for material changes we will notify you through the Services or by email before they take effect. If you keep using the Services after the changes take effect, you accept the updated Terms.",
    ],
  },
  {
    id: "general",
    title: "General Terms",
    summary:
      "These Terms are our full agreement, and California users have extra complaint rights.",
    paragraphs: [
      "These Terms and our Privacy Policy are the entire agreement between you and Rolenaro about the Services. If any provision is found unenforceable, the rest remain in effect. Our failure to enforce any provision is not a waiver. You may not assign these Terms without our consent; we may assign them in connection with a merger, acquisition, or sale of assets.",
      "California users: under California Civil Code § 1789.3, you may report complaints to the Complaint Assistance Unit of the Division of Consumer Services of the California Department of Consumer Affairs, 1625 North Market Blvd., Suite N 112, Sacramento, CA 95834, or by phone at (800) 952-5210.",
    ],
  },
];
