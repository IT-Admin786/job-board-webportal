import { DetailRow } from "@/components/common";
import { Card, CardHeader, CardTitle } from "@/components/ui";

import { SCHOOL_SECTOR_LABELS, SCHOOL_TYPE_LABELS } from "@/lib/constants";
import type { ApiSchoolDetail } from "@/lib/schemas";
import {
  formatStudentCount,
  getSchoolGradeRangeLabel,
  getSchoolLevelsLabel,
} from "@/lib/utils";
import { SchoolOpenRolesLink } from "./school-open-roles-link";

interface SchoolFactsProps {
  school: ApiSchoolDetail;
}

export function SchoolFacts({ school }: SchoolFactsProps) {
  const isHiring = school.openJobsCount > 0;
  const levelsLabel = getSchoolLevelsLabel(school);
  const gradesLabel = getSchoolGradeRangeLabel(school);

  return (
    <Card as="section" aria-labelledby="school-facts-heading">
      <CardHeader className="mb-2">
        <CardTitle id="school-facts-heading" as="h2" size="md">
          At a Glance
        </CardTitle>
      </CardHeader>

      <dl className="flex flex-col divide-y divide-border">
        <DetailRow
          label="Open roles"
          value={
            isHiring ? (
              <SchoolOpenRolesLink
                slug={school.slug}
                className="font-semibold text-success-600 hover:underline"
              >
                {school.openJobsCount}
              </SchoolOpenRolesLink>
            ) : (
              "None right now"
            )
          }
        />
        {school.sector && (
          <DetailRow
            label="Sector"
            value={SCHOOL_SECTOR_LABELS[school.sector]}
          />
        )}
        {school.type && (
          <DetailRow
            label="School type"
            value={SCHOOL_TYPE_LABELS[school.type]}
          />
        )}
        {levelsLabel && <DetailRow label="Level" value={levelsLabel} />}
        {gradesLabel && <DetailRow label="Grades" value={gradesLabel} />}
        {school.studentCount ? (
          <DetailRow
            label="Students"
            value={formatStudentCount(school.studentCount)}
          />
        ) : null}
        {school.district?.name && (
          <DetailRow label="District" value={school.district.name} />
        )}
      </dl>
    </Card>
  );
}
