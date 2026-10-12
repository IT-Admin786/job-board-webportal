"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Menu, Search, X } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useState } from "react";

import { useSystemConfig } from "@/components/context/config-provider";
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
  /** When true, shows candidate/employer account controls instead of auth CTAs. */
  isAuthenticated?: boolean;
  /** Slot for authenticated controls (profile menu, notifications). */
  accountSlot?: React.ReactNode;
  onPostJob?: () => void;
  signInHref?: Route;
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
  onPostJob,
  signInHref = "/sign-in" as Route,
  createAccountHref = "/create-account" as Route,
}: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isAuthEnabled = useSystemConfig({ key: "IS_AUTH_ENABLED" });
  const isEmployerModuleEnabled = useSystemConfig({
    key: "IS_EMPLOYER_MODULE_ENABLED",
  });

  const authActions = isAuthEnabled ? (
    isAuthenticated ? (
      accountSlot
    ) : (
      <>
        <Link href={"/"} className={siteHeaderNavLinkClassName({})}>
          For Employers
        </Link>
        <Button variant="tertiary" size="sm" href={signInHref}>
          Sign In
        </Button>
        <Button variant="primary" size="sm" href={createAccountHref}>
          Create Account
        </Button>
      </>
    )
  ) : null;

  const visibleNavLinks = isEmployerModuleEnabled ? navLinks : [];
  const hasNavLinks = visibleNavLinks.length > 0;
  const hasDrawerContent = hasNavLinks || Boolean(authActions);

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
          <Button
            href={PATHS.APPLICATIONS}
            leadingIcon={<Search size={18} />}
            size="sm"
          >
            Track Your Application
          </Button>
          {isEmployerModuleEnabled && (
            <Button variant="secondary" size="sm" onClick={onPostJob}>
              Post a Job
            </Button>
          )}
          <div className="hidden items-center gap-3 desktop-sm:flex">
            {authActions}
          </div>
          {hasDrawerContent ? (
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
          ) : null}
        </div>
      </div>

      {drawerOpen && hasDrawerContent ? (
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
          <div className="mt-3 flex flex-col gap-3">{authActions}</div>
        </div>
      ) : null}
    </header>
  );
}
