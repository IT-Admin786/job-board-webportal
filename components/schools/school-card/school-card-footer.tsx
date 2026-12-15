import { ArrowRight, Globe } from "lucide-react";

import { Button } from "@/components/ui";

import type { ApiSchoolPublic } from "@/lib/schemas";
import {
  getSchoolDetailLink,
  getSchoolOpenJobsLink,
  hasText,
  pluralize,
} from "@/lib/utils";

interface SchoolCardFooterProps {
  school: ApiSchoolPublic;
  isHiring: boolean;
}

export function SchoolCardFooter({ school, isHiring }: SchoolCardFooterProps) {
  const { slug, website } = school;
  const hasSlug = hasText(slug);
  const hasWebsite = hasText(website);

  if (!hasSlug && !hasWebsite) {
    return null;
  }

  return (
    <footer className="flex items-center gap-2">
      {hasSlug && isHiring && (
        <Button
          href={getSchoolOpenJobsLink(slug)}
          variant="secondary"
          size="sm"
          className="flex-1"
          aria-label={`View open roles at ${school.name}`}
        >
          View{" "}
          {pluralize({
            length: school.openJobsCount,
            singular: "open role",
            plural: "open roles",
            showCount: true,
            empty: "No open roles",
          })}
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
      )}
      {hasSlug && !isHiring && (
        <Button
          href={getSchoolDetailLink(slug)}
          variant="secondary"
          size="sm"
          className="flex-1"
          aria-label={`View ${school.name} profile`}
        >
          View school profile
          <ArrowRight size={16} aria-hidden="true" />
        </Button>
      )}

      {hasWebsite && (
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${school.name} website (opens in a new tab)`}
          className="inline-flex size-control-sm items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <Globe size={16} aria-hidden="true" />
        </a>
      )}
    </footer>
  );
}
