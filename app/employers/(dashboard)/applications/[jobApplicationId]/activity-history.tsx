import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import { ApplicationActivity } from "@/lib/types";
import { safeDateFormat } from "@/lib/utils";

interface ActivityHistoryProps {
  activity: ApplicationActivity[];
}

export function ActivityHistory({ activity }: ActivityHistoryProps) {
  return (
    <Card as="section" raised aria-labelledby="activity-heading">
      <CardHeader className="mb-4">
        <CardTitle id="activity-heading" className="text-heading-sm">
          Activity History
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="flex flex-col" role="list">
          {activity.map((event) => (
            <li
              key={event.id}
              className="relative border-l border-border pb-5 pl-6 last:border-transparent last:pb-0"
            >
              <span
                className="absolute top-1 -left-1 size-2 rounded-full bg-primary"
                aria-hidden="true"
              />
              <p className="text-body-sm font-medium text-foreground">
                {event.title}
              </p>
              <p className="text-caption text-muted-foreground">
                {event.detail} ·{" "}
                <time dateTime={event.createdAt}>
                  {safeDateFormat(event.createdAt, DateFormat.DATE_TIME)}
                </time>
              </p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
