import {
  FileCheck,
  HeartHandshake,
  MapPin,
  School,
  type LucideIcon,
} from "lucide-react";

interface AboutHighlight {
  title: string;
  description: string;
  icon: LucideIcon;
}

interface AboutAudience {
  title: string;
  points: string[];
}

export const ABOUT_HIGHLIGHTS: AboutHighlight[] = [
  {
    title: "Jobs close to home",
    description:
      "Search roles near your preferred location so your next job fits your life, not just your resume.",
    icon: MapPin,
  },
  {
    title: "Schools that care",
    description:
      "Discover openings at schools and programs dedicated to supporting students with diverse learning needs.",
    icon: School,
  },
  {
    title: "Simple applications",
    description:
      "Apply in a few clear steps, with every detail about the role available before you start.",
    icon: FileCheck,
  },
  {
    title: "Meaningful work",
    description:
      "Every role on Rolenaro is a chance to make a lasting difference in a student's life.",
    icon: HeartHandshake,
  },
];

export const ABOUT_AUDIENCES: AboutAudience[] = [
  {
    title: "For Candidates",
    points: [
      "Browse teaching, therapy, and support roles in one place.",
      "See pay, schedule, and benefits up front.",
      "Share openings with friends and colleagues in one click.",
    ],
  },
  {
    title: "For Schools",
    points: [
      "Reach local candidates who are ready to make an impact.",
      "Showcase your school, culture, and benefits.",
      "Fill urgent positions faster with featured listings.",
    ],
  },
];
