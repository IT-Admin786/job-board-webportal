import Link from "next/link";

import { Logo } from "@/components/layout/logo";

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface SiteFooterProps {
  tagline?: string;
  columns?: FooterColumn[];
  copyright?: string;
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Candidates",
    links: [
      { label: "Find Jobs", href: "/jobs" },
      { label: "Saved Jobs", href: "/candidate/saved" },
      { label: "Career Resources", href: "/resources" },
    ],
  },
  {
    title: "Employers",
    links: [
      { label: "Post a Job", href: "/employer/post-job" },
      { label: "Pricing", href: "/employer/pricing" },
      { label: "Employer Dashboard", href: "/employer/dashboard" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
    ],
  },
];

export function SiteFooter({
  tagline = "Connecting candidates with employers who value great work.",
  columns = DEFAULT_COLUMNS,
  copyright = "© 2026 HireScope. All rights reserved.",
}: SiteFooterProps) {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-app px-6 pb-8 pt-12">
        <div className="grid grid-cols-1 gap-8 mobile:grid-cols-2 md:grid-cols-4">
          <div className="flex max-w-3xs flex-col gap-3">
            <Logo />
            <p className="text-body-sm text-muted-foreground">{tagline}</p>
          </div>

          {columns.map((column) => (
            <nav
              key={column.title}
              className="flex flex-col gap-3"
              aria-label={column.title}
            >
              <p className="text-label-sm font-semibold uppercase text-muted-foreground">
                {column.title}
              </p>
              {column.links.map((link) => (
                <Link
                  key={link.href}
                  href={"/"}
                  className="inline-flex min-h-8 items-center text-body-sm text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 border-t border-border pt-6 text-caption text-muted-foreground mobile:flex-row mobile:items-center mobile:justify-between">
          <span>{copyright}</span>
        </div>
      </div>
    </footer>
  );
}
