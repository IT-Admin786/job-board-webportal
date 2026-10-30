"use client";

import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import { Suspense } from "react";

import { EmployerSearchInput } from "@/components/employer/employer-search-input";
import { Logo, ProfileMenu } from "@/components/layout";
import { Button } from "@/components/ui";

import { EMPLOYER_NAV_ITEMS, PATHS } from "@/lib/constants";
import { useAuth, useEmployerSignOut } from "@/hooks";

export function EmployerTopBar() {
  const pathname = usePathname();
  const contact = useAuth({ key: "contact" });
  const { signOut } = useEmployerSignOut();

  const pageTitle = EMPLOYER_NAV_ITEMS.find(
    ({ href }) => href === pathname,
  )?.label;

  return (
    <header className="sticky top-0 z-20 flex h-header items-center justify-between gap-4 border-b border-border bg-card px-4 md:px-8">
      <div className="flex items-center gap-4">
        <Logo href={PATHS.EMPLOYER.DASHBOARD} className="lg:hidden" />
        {pageTitle && (
          <h1 className="hidden text-heading-lg font-semibold text-foreground lg:block">
            {pageTitle}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Suspense>
          <EmployerSearchInput key={pathname} />
        </Suspense>
        {contact && <ProfileMenu contact={contact} onSignOut={signOut} />}
        <Button
          size="sm"
          leadingIcon={<Plus className="size-4" />}
          className="hidden sm:inline-flex"
        >
          Post a Job
        </Button>
      </div>
    </header>
  );
}
