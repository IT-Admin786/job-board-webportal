import { Badge } from "@/components/ui";

import {
  SCHOOL_LEVEL_LABELS,
  SCHOOL_SECTOR_LABELS,
  SCHOOL_SECTOR_TONES,
  SCHOOL_TYPE_LABELS,
} from "@/lib/constants";
import type { ApiSchoolPublic } from "@/lib/schemas";

interface SchoolCardTagsProps {
  school: Pick<ApiSchoolPublic, "sector" | "type" | "levels">;
}

export function SchoolCardTags({ school }: SchoolCardTagsProps) {
  const { sector, type, levels } = school;
  const hasSector = sector !== undefined && sector !== null;
  const hasType = type !== undefined && type !== null;

  if (!hasSector && !hasType && levels.length === 0) {
    return null;
  }

  return (
    <ul
      className="flex flex-wrap gap-2"
      aria-label="School sector, type and levels"
    >
      {hasSector && (
        <li>
          <Badge tone={SCHOOL_SECTOR_TONES[sector]}>
            {SCHOOL_SECTOR_LABELS[sector]}
          </Badge>
        </li>
      )}
      {hasType && (
        <li>
          <Badge>{SCHOOL_TYPE_LABELS[type]}</Badge>
        </li>
      )}
      {levels.map((level) => (
        <li key={level}>
          <Badge>{SCHOOL_LEVEL_LABELS[level]}</Badge>
        </li>
      ))}
    </ul>
  );
}
