import { MapPin, School, Share2, Sparkles } from "lucide-react";
import Image from "next/image";

import { Breadcrumb, InfoTooltip, ShareDialog } from "@/components/common";
import { Avatar, Badge, Button } from "@/components/ui";

import {
  PATHS,
  SCHOOL_IMAGES_DISCLAIMER,
  SCHOOL_LEVEL_LABELS,
  SCHOOL_SECTOR_LABELS,
  SCHOOL_SECTOR_TONES,
  SCHOOL_TYPE_LABELS,
} from "@/lib/constants";
import type { ApiSchoolDetail } from "@/lib/schemas";
import {
  getSchoolDetailLink,
  getSchoolLocationLabel,
  pluralize,
} from "@/lib/utils";
import { SchoolOpenRolesLink } from "./school-open-roles-link";

interface SchoolProfileHeaderProps {
  school: ApiSchoolDetail;
}

export function SchoolProfileHeader({ school }: SchoolProfileHeaderProps) {
  const isHiring = school.openJobsCount > 0;

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto flex w-full max-w-app flex-col gap-4 px-6 py-6">
        <Breadcrumb
          items={[
            { label: "Home", href: PATHS.HOME },
            { label: "Schools", href: PATHS.SCHOOLS.LIST },
            { label: school.name },
          ]}
        />

        <SchoolCoverImage school={school} />

        <div className="-mt-14 flex flex-col gap-4 px-2 sm:px-6 md:flex-row md:items-end md:justify-between relative">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-5">
            <Avatar
              name={school.name}
              imageUrl={school.logoUrl ?? undefined}
              size={96}
              imageFit="contain"
              className="bg-primary-subtle text-primary ring-4 ring-card"
            />
            <div className="flex min-w-0 flex-col gap-1">
              <h1 className="text-heading-lg font-bold text-foreground">
                {school.name}
              </h1>
              {school.district?.name !== undefined &&
                school.district.name !== "" && (
                  <p className="text-body-md text-muted-foreground">
                    {school.district.name}
                  </p>
                )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isHiring && (
              <Button asChild>
                <SchoolOpenRolesLink slug={school.slug}>
                  See{" "}
                  {pluralize({
                    length: school.openJobsCount,
                    singular: "open role",
                    plural: "open roles",
                    empty: "No open roles",
                    showCount: true,
                  })}
                </SchoolOpenRolesLink>
              </Button>
            )}

            <ShareDialog
              title={school.name}
              path={getSchoolDetailLink(school.slug)}
              dialogTitle="Share this school"
            >
              <Button
                variant="ghost"
                leadingIcon={<Share2 size={16} aria-hidden="true" />}
              >
                Share
              </Button>
            </ShareDialog>
          </div>
        </div>

        <SchoolHighlights school={school} />
      </div>
    </header>
  );
}

function SchoolCoverImage({ school }: SchoolProfileHeaderProps) {
  return (
    <div className="relative">
      {school.coverImageUrl !== undefined &&
      school.coverImageUrl !== null &&
      school.coverImageUrl !== "" ? (
        <Image
          src={school.coverImageUrl}
          alt={`${school.name} campus`}
          width={1280}
          height={320}
          unoptimized
          priority
          className="h-40 w-full rounded-xl border border-border object-cover md:h-56"
        />
      ) : (
        <div
          className="flex h-40 items-center justify-end overflow-hidden rounded-xl border border-border bg-linear-to-br from-primary-50 to-primary-100 pr-10 md:h-56"
          aria-hidden="true"
        >
          <School className="size-40 -rotate-12 text-primary-500/15 md:size-56" />
        </div>
      )}

      {((school.logoUrl != null && school.logoUrl !== "") ||
        (school.coverImageUrl != null && school.coverImageUrl !== "")) && (
        <span className="absolute top-3 right-3 inline-flex rounded-full bg-card/90 p-1 shadow-sm">
          <InfoTooltip
            content={SCHOOL_IMAGES_DISCLAIMER}
            ariaLabel="About the school logo and banner"
          />
        </span>
      )}
    </div>
  );
}

function SchoolHighlights({ school }: SchoolProfileHeaderProps) {
  return (
    <ul
      className="flex flex-wrap items-center gap-2 px-2 sm:px-6"
      aria-label="School highlights"
    >
      <li className="inline-flex items-center gap-1 text-body-sm text-muted-foreground">
        <MapPin size={16} aria-hidden="true" />
        {getSchoolLocationLabel(school)}
      </li>

      {school.openJobsCount > 0 && (
        <li>
          <Badge
            tone="success"
            icon={<Sparkles size={12} aria-hidden="true" />}
          >
            Hiring now
          </Badge>
        </li>
      )}

      {school.sector != null && (
        <li>
          <Badge tone={SCHOOL_SECTOR_TONES[school.sector]}>
            {SCHOOL_SECTOR_LABELS[school.sector]}
          </Badge>
        </li>
      )}

      {school.type != null && (
        <li>
          <Badge>{SCHOOL_TYPE_LABELS[school.type]}</Badge>
        </li>
      )}

      {school.levels.map((level) => (
        <li key={level}>
          <Badge>{SCHOOL_LEVEL_LABELS[level]}</Badge>
        </li>
      ))}
    </ul>
  );
}
