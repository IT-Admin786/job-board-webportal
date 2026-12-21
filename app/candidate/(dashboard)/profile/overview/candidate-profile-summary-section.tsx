import type { ReactNode } from "react";

interface CandidateProfileSummarySectionProps {
  title: string;
  /** Shown beside the title, such as the section's Edit button. */
  action?: ReactNode;
  children: ReactNode;
}

export function CandidateProfileSummarySection({
  title,
  action,
  children,
}: CandidateProfileSummarySectionProps) {
  return (
    <section className="flex flex-col gap-3 border-t border-border pt-6">
      <div className="flex min-h-control-sm items-center justify-between gap-3">
        <h3 className="text-body-md font-semibold text-foreground">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}
