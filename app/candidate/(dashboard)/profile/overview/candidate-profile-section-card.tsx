import type { ReactNode } from "react";

import { Card, CardTitle } from "@/components/ui";

interface CandidateProfileSectionCardProps {
  title: string;
  /** Shown beside the title, such as the section's Edit button. */
  action?: ReactNode;
  children: ReactNode;
}

export function CandidateProfileSectionCard({
  title,
  action,
  children,
}: CandidateProfileSectionCardProps) {
  return (
    <Card as="section" padded="md" className="flex flex-col gap-4">
      <div className="flex min-h-control-sm items-center justify-between gap-3">
        <CardTitle as="h2" size="md">
          {title}
        </CardTitle>
        {action}
      </div>
      {children}
    </Card>
  );
}
