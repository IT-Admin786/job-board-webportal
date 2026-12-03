"use client";

import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef } from "react";

import { Logo, ProfileMenu } from "@/components/layout";
import {
  Button,
  SidebarTrigger,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  useSidebar,
} from "@/components/ui";

import {
  EMPLOYER_NAV_ITEMS,
  PATHS,
  SIDEBAR_HOVER_OPEN_DELAY_MS,
} from "@/lib/constants";
import { useAuth, useEmployerSignOut } from "@/hooks";

export function EmployerTopBar() {
  const pathname = usePathname();
  const contact = useAuth({ key: "contact" });
  const { signOut } = useEmployerSignOut();
  const { open, isMobile, setOpen } = useSidebar();
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const cancelHoverOpen = () => clearTimeout(hoverTimeoutRef.current);

  const openSidebarOnHover = () => {
    if (open || isMobile) return;
    hoverTimeoutRef.current = setTimeout(
      () => setOpen(true),
      SIDEBAR_HOVER_OPEN_DELAY_MS,
    );
  };

  const pageTitle = EMPLOYER_NAV_ITEMS.find(({ href }) =>
    pathname.startsWith(href),
  )?.label;

  return (
    <header className="sticky top-0 z-20 flex h-header items-center justify-between gap-4 border-b border-border bg-card px-4 md:px-8">
      <div className="flex items-center gap-2 sm:gap-4">
        <Tooltip>
          <TooltipTrigger asChild>
            <SidebarTrigger
              onMouseEnter={openSidebarOnHover}
              onMouseLeave={cancelHoverOpen}
              onClick={cancelHoverOpen}
            />
          </TooltipTrigger>
          <TooltipContent side="bottom">Toggle sidebar (Ctrl+B)</TooltipContent>
        </Tooltip>
        <Logo href={PATHS.HOME} className="lg:hidden" />
        {pageTitle && (
          <h1 className="hidden text-heading-lg font-semibold text-foreground lg:block">
            {pageTitle}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-3">
        {contact && <ProfileMenu contact={contact} onSignOut={signOut} />}
        <Button
          href={PATHS.EMPLOYER.POST_JOB}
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
