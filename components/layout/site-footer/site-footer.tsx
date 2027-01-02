"use client";

import type { Route } from "next";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";

import { PATHS } from "@/lib/constants";

interface FooterLink {
  label: string;
  href: Route;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
  isCandidateColumn?: boolean;
  isEmployerColumn?: boolean;
}

interface SiteFooterProps {
  tagline?: string;
  columns?: FooterColumn[];
  copyright?: string;
}

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    title: "Candidates",
    isCandidateColumn: true,
    links: [
      { label: "Find Jobs", href: PATHS.JOBS.LIST },
      { label: "Saved Jobs", href: PATHS.HOME },
      { label: "Career Resources", href: PATHS.HOME },
    ],
  },
  {
    title: "Employers",
    isEmployerColumn: true,
    links: [
      { label: "Post a Job", href: PATHS.EMPLOYER.POST_JOB },
      { label: "Pricing", href: PATHS.HOME },
      { label: "Employer Dashboard", href: PATHS.EMPLOYER.DASHBOARD },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: PATHS.ABOUT },
      { label: "Blog", href: PATHS.BLOG.LIST },
      { label: "Contact", href: PATHS.CONTACT },
      { label: "Terms and Conditions", href: PATHS.TERMS },
    ],
  },
];

export function SiteFooter({
  tagline = "Connecting candidates with employers who value great work.",
  columns = DEFAULT_COLUMNS,
  copyright = "© 2026 Rolenaro. All rights reserved.",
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
              {column.links.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="inline-flex min-h-8 items-center text-body-sm text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-start gap-4 border-t border-border pt-6 text-caption text-muted-foreground mobile:flex-row mobile:items-center mobile:justify-between">
          <small>{copyright}</small>
        </div>
      </div>
    </footer>
  );
}
