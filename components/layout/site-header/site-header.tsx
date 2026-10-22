"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Menu, X } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useState } from "react";

import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui";

import { PATHS } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface NavLink {
  label: string;
  href: string;
  isActive?: boolean;
}

interface SiteHeaderProps {
  navLinks?: NavLink[];
  isAuthenticated?: boolean;
  accountSlot?: React.ReactNode;
  createAccountHref?: Route;
}

const DEFAULT_LINKS: NavLink[] = [
  { label: "Find Jobs", href: "/jobs", isActive: true },
  { label: "Companies", href: "/companies" },
  { label: "Career Resources", href: "/resources" },
];

const navLinkVariants = cva(
  "inline-flex min-h-11 items-center text-body-md font-medium text-muted-foreground hover:text-foreground",
  {
    variants: {
      active: {
        true: "font-semibold text-foreground",
        false: "",
      },
    },
    defaultVariants: {
      active: false,
    },
  },
);

interface SiteHeaderNavLinkProps extends VariantProps<typeof navLinkVariants> {
  className?: string;
}

function siteHeaderNavLinkClassName({
  active,
  className,
}: SiteHeaderNavLinkProps) {
  return cn(navLinkVariants({ active }), className);
}

export function SiteHeader({
  navLinks = DEFAULT_LINKS,
  isAuthenticated = false,
  accountSlot,
}: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const visibleNavLinks = navLinks;
  const hasNavLinks = visibleNavLinks.length > 0;

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-card">
      <div className="mx-auto flex h-header max-w-app items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-8">
          <Logo />
          {hasNavLinks ? (
            <nav
              className="hidden items-center gap-6 desktop-sm:flex"
              aria-label="Primary"
            >
              {visibleNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={"/"}
                  className={siteHeaderNavLinkClassName({
                    active: link.isActive,
                  })}
                  aria-current={link.isActive ? "page" : undefined}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ) : null}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-3 desktop-sm:flex">
            <AuthActions
              isAuthenticated={isAuthenticated}
              accountSlot={accountSlot}
            />
          </div>
          <Button
            variant="ghost"
            size="icon"
            aria-label={drawerOpen ? "Close menu" : "Open menu"}
            aria-expanded={drawerOpen}
            className="desktop-sm:hidden"
            onClick={() => setDrawerOpen((value) => !value)}
          >
            {drawerOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>

      {drawerOpen ? (
        <div className="flex flex-col gap-2 border-t border-border px-6 py-4 desktop-sm:hidden">
          {hasNavLinks ? (
            <nav aria-label="Mobile">
              {visibleNavLinks.map((link) => (
                <Link
                  key={link.href}
                  href={"/"}
                  className={siteHeaderNavLinkClassName({})}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          ) : null}
          <div className="mt-3 flex flex-col gap-3">
            <AuthActions
              isAuthenticated={isAuthenticated}
              accountSlot={accountSlot}
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}

type AuthActionsProps = {
  isAuthenticated: boolean;
  accountSlot: React.ReactNode;
};
function AuthActions({ isAuthenticated, accountSlot }: AuthActionsProps) {
  return isAuthenticated ? (
    accountSlot
  ) : (
    <>
      <Button href={PATHS.EMPLOYER.SIGN_UP} size="sm" variant="link">
        For Employers
      </Button>
    </>
  );
}
// <Button variant="secondary" size="sm" onClick={onPostJob}>
//   Post a Job
// </Button>

// <Button variant="tertiary" size="sm"  href={signInHref}>
//   Sign In
// </Button>
// <Button variant="primary" size="sm" href={createAccountHref}>
//   Create Account
// </Button>
