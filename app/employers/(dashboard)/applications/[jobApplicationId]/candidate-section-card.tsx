"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { ReactNode, useId, useState } from "react";

import { cn } from "@/lib/utils";

interface CandidateSectionCardProps {
  title: string;
  meta?: ReactNode;
  children: ReactNode;
  isCollapsibleOnMobile?: boolean;
  className?: string;
}

export function CandidateSectionCard({
  title,
  meta,
  children,
  isCollapsibleOnMobile = false,
  className,
}: CandidateSectionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const headingId = useId();
  const contentId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className={cn(
        "flex scroll-mt-header flex-col gap-4 rounded-xl border border-border bg-card p-5 md:gap-5 md:px-7 md:py-6",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 id={headingId} className="text-heading-sm font-semibold">
          {title}
        </h3>
        {meta && (
          <div className="text-body-sm text-muted-foreground">{meta}</div>
        )}
      </div>
      <div
        id={contentId}
        className={cn(
          isCollapsibleOnMobile && !isExpanded && "hidden md:block",
        )}
      >
        {children}
      </div>
      {isCollapsibleOnMobile && (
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
      )}
    </section>
  );
}
