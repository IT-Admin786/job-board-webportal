"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { ReactNode, useId, useState } from "react";

import { cn } from "@/lib/utils";

interface CandidateSectionCardProps {
  title: string;
  children: ReactNode;
}

/** A section of the candidate record; collapsed on mobile until expanded. */
export function CandidateSectionCard({
  title,
  children,
}: CandidateSectionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const headingId = useId();
  const contentId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="flex scroll-mt-header flex-col gap-4 rounded-xl border border-border bg-card p-5 md:gap-5 md:px-7 md:py-6"
    >
      <h3 id={headingId} className="text-heading-sm font-semibold">
        {title}
      </h3>
      <div id={contentId} className={cn(!isExpanded && "hidden md:block")}>
        {children}
      </div>
      <button
        type="button"
        aria-expanded={isExpanded}
        aria-controls={contentId}
        onClick={() => setIsExpanded((value) => !value)}
        className="flex min-h-11 items-center gap-1 self-start text-body-sm font-medium text-primary md:hidden"
      >
        {isExpanded ? "Collapse" : "Expand"} {title}
        {isExpanded ? (
          <ChevronUp className="size-4" aria-hidden="true" />
        ) : (
          <ChevronDown className="size-4" aria-hidden="true" />
        )}
      </button>
    </section>
  );
}
