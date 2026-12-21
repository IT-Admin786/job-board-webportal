import { MapPin } from "lucide-react";
import Link from "next/link";

import { Card } from "@/components/ui";

import { FALLBACK_VALUE } from "@/lib/constants";
import type { ApiSchoolPublic } from "@/lib/schemas";
import {
  formatStudentCount,
  getSchoolDetailLink,
  getSchoolLocationLabel,
  hasText,
} from "@/lib/utils";
import { SchoolCardFooter } from "./school-card-footer";
import { SchoolCardMedia } from "./school-card-media";
import { SchoolCardTags } from "./school-card-tags";

interface SchoolCardProps {
  school: ApiSchoolPublic;
}

export function SchoolCard({ school }: SchoolCardProps) {
  const { slug, description, studentCount } = school;
  const titleId = `school-${school.schoolId}`;
  const isHiring = school.openJobsCount > 0;
  const districtName = school.district?.name;

  return (
    <Card
      padded="none"
      interactive
      aria-labelledby={titleId}
      className="flex h-full flex-col overflow-hidden"
    >
      <SchoolCardMedia school={school} isHiring={isHiring} />

      <div className="flex flex-1 flex-col gap-3 px-4 pb-4 pt-9">
        <header className="flex flex-col gap-0.5">
          <h2
            id={titleId}
            className="line-clamp-1 text-heading-sm font-semibold text-foreground"
          >
            {hasText(slug) ? (
              <Link
                href={getSchoolDetailLink(slug)}
                className="hover:text-primary hover:underline"
              >
                {school.name}
              </Link>
            ) : (
              school.name
            )}
          </h2>
          {hasText(districtName) && (
            <p className="line-clamp-1 text-body-sm text-muted-foreground">
              {districtName}
            </p>
          )}
        </header>

        <p className="inline-flex items-center gap-1 text-body-sm text-muted-foreground">
          <MapPin size={16} aria-hidden="true" />
          {getSchoolLocationLabel(school)}
        </p>

        {hasText(description) && (
          <p className="line-clamp-2 text-body-sm text-muted-foreground">
            {description}
          </p>
        )}

        <SchoolCardTags school={school} />

        <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-border pt-3">
          <div className="flex flex-col">
            <dt className="text-caption text-muted-foreground">Students</dt>
            <dd className="text-body-md font-semibold text-foreground">
              {studentCount !== undefined &&
              studentCount !== null &&
              studentCount > 0
                ? formatStudentCount(studentCount)
                : FALLBACK_VALUE}
            </dd>
          </div>
          <div className="flex flex-col">
            <dt className="text-caption text-muted-foreground">Open roles</dt>
            <dd
              className={
                isHiring
                  ? "text-body-md font-semibold text-success-600"
                  : "text-body-md font-semibold text-muted-foreground"
              }
            >
              {isHiring ? school.openJobsCount : "None right now"}
            </dd>
          </div>
        </dl>

        <SchoolCardFooter school={school} isHiring={isHiring} />
      </div>
    </Card>
  );
}
