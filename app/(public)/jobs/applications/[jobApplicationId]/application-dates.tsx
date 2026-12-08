import { Card } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import type { ApiCandidateApplicationDetails } from "@/lib/schemas";
import { safeDateFormat } from "@/lib/utils";

interface ApplicationDatesProps {
  application: ApiCandidateApplicationDetails;
}

export function ApplicationDates({ application }: ApplicationDatesProps) {
  const { appliedAt, updatedAt } = application;

  const dates = [
    { label: "Applied On", date: appliedAt },
    { label: "Last Updated", date: updatedAt },
  ];

  return (
    <Card as="section" padded="md" aria-label="Application dates">
      <dl className="flex flex-col gap-4">
        {dates.map(({ label, date }) => (
          <div key={label} className="flex flex-col gap-1">
            <dt className="text-label-sm font-semibold text-muted-foreground">
              {label}
            </dt>
            <dd className="text-body-md text-foreground">
              <time dateTime={date?.toISOString()}>
                {safeDateFormat(date, DateFormat.FULL_DATE)}
              </time>
            </dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
