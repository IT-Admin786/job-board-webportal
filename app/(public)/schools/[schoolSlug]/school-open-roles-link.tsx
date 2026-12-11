"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";

import { SchoolDetailTabEnum } from "@/lib/types";
import { getSchoolOpenJobsLink } from "@/lib/utils";
import { useLocationHash } from "@/hooks";

interface SchoolOpenRolesLinkProps extends Omit<
  ComponentProps<typeof Link>,
  "href"
> {
  slug: string;
}

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>) {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

/**
 * Links to the Open Roles tab on this page. A router push doesn't fire
 * "hashchange", so a plain click sets the hash itself and scrolls to the tabs;
 * modified clicks still open the link in a new tab or window.
 */
export function SchoolOpenRolesLink({
  slug,
  onClick,
  ...rest
}: SchoolOpenRolesLinkProps) {
  const [, setHash] = useLocationHash();

  const openRolesTab = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented || !isPlainLeftClick(event)) return;

    event.preventDefault();
    setHash(SchoolDetailTabEnum.OPEN_ROLES, { addHistoryEntry: true });
    document
      .getElementById(SchoolDetailTabEnum.OPEN_ROLES)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Link {...rest} href={getSchoolOpenJobsLink(slug)} onClick={openRolesTab} />
  );
}
