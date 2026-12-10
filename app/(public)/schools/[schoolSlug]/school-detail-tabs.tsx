"use client";

import type { ReactNode } from "react";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui";

import type { ApiJob, ApiSchoolPublic } from "@/lib/schemas";
import { SchoolDetailTabEnum } from "@/lib/types";
import { isEnumValue } from "@/lib/utils";
import { useLocationHash } from "@/hooks";
import { SchoolOpenJobs } from "./school-open-jobs";

interface SchoolDetailTabsProps {
  school: ApiSchoolPublic;
  initialJobsPage: ApiPaginationResponse<ApiJob[]>;
  /** The About panel, rendered on the server; without it only open roles show. */
  about: ReactNode;
}

const TAB_PANEL_CLASS_NAME = "data-[state=inactive]:hidden";

export function SchoolDetailTabs({
  school,
  initialJobsPage,
  about,
}: SchoolDetailTabsProps) {
  const [hash, setHash] = useLocationHash();
  const hasAbout = Boolean(about);
  const isTabInHash =
    isEnumValue(SchoolDetailTabEnum, hash) &&
    (hash !== SchoolDetailTabEnum.ABOUT || hasAbout);
  const activeTab = isTabInHash
    ? hash
    : hasAbout
      ? SchoolDetailTabEnum.ABOUT
      : SchoolDetailTabEnum.OPEN_ROLES;

  return (
    // The id lets "#open-roles" links scroll here; the hash then opens that tab.
    <Tabs
      id={SchoolDetailTabEnum.OPEN_ROLES}
      value={activeTab}
      onValueChange={setHash}
      className="flex scroll-mt-header flex-col gap-6"
    >
      <div className="border-b border-border">
        <TabsList aria-label={`About ${school.name} and its open roles`}>
          {hasAbout && (
            <TabsTrigger value={SchoolDetailTabEnum.ABOUT}>About</TabsTrigger>
          )}
          <TabsTrigger value={SchoolDetailTabEnum.OPEN_ROLES}>
            Open Roles
            <span className="rounded-sm bg-muted px-1.5 text-label-sm text-muted-foreground group-data-[state=active]:bg-primary-subtle group-data-[state=active]:text-primary">
              {school.openJobsCount}
            </span>
          </TabsTrigger>
        </TabsList>
      </div>

      {/* Both panels stay mounted so search engines read the description and the jobs. */}
      {hasAbout && (
        <TabsContent
          value={SchoolDetailTabEnum.ABOUT}
          forceMount
          className={TAB_PANEL_CLASS_NAME}
        >
          {about}
        </TabsContent>
      )}
      <TabsContent
        value={SchoolDetailTabEnum.OPEN_ROLES}
        forceMount
        className={TAB_PANEL_CLASS_NAME}
      >
        <SchoolOpenJobs school={school} initialPage={initialJobsPage} />
      </TabsContent>
    </Tabs>
  );
}
