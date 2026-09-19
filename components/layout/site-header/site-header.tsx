"use client";

import { cva, type VariantProps } from "class-variance-authority";
import { Menu, X } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";
import { useContext, useState } from "react";
import { useStore } from "zustand";

import { SystemConfigContext } from "@/components/context/config-provider";
import { Logo } from "@/components/layout/logo";
import { Button } from "@/components/ui";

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
  const appStore = useContext(SystemConfigContext);

  if (!appStore) throw new Error("SystemConfigContext not found");

  const isAuthEnabled = useStore(appStore, (state) => {
    return state.IS_AUTH_ENABLED;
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

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-card">
      <div className="mx-auto flex h-header max-w-app items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-8">
          <Logo />
          <nav
            className="hidden items-center gap-6 desktop-sm:flex"
            aria-label="Primary"
          >
            {navLinks.map((link) => (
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
        </div>

        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={onPostJob}>
            Post a Job
          </Button>
          <div className="hidden items-center gap-3 desktop-sm:flex">
            {authActions}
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
          <nav aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={"/"}
                className={siteHeaderNavLinkClassName({})}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-3">{authActions}</div>
        </div>
      ) : null}
    </header>
  );
}
