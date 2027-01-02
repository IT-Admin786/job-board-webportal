import Link from "next/link";

import type { NumberedTermsSection } from "@/lib/types";
import { cn } from "@/lib/utils";

interface TermsContentsNavProps {
  sections: NumberedTermsSection[];
  activeSectionId?: string;
}

export function TermsContentsNav({
  sections,
  activeSectionId,
}: TermsContentsNavProps) {
  if (sections.length === 0) {
    return null;
  }

  return (
    <nav
      aria-label="Terms sections"
      className="custom-scrollbar hidden max-h-sticky-panel w-64 shrink-0 overflow-y-auto rounded-xl border border-border bg-card p-2 lg:sticky lg:top-sticky-offset lg:block print:hidden"
    >
      <ol className="flex flex-col">
        {sections.map((section) => {
          const isActive = section.id === activeSectionId;

          return (
            <li key={section.id}>
              <Link
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                title={section.title}
                className={cn(
                  "block truncate rounded-md border-l-2 border-transparent px-3 py-1 text-body-sm text-muted-foreground hover:bg-secondary hover:text-foreground",
                  isActive &&
                    "border-primary bg-primary-subtle font-medium text-primary",
                )}
              >
                {section.number}. {section.title}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
