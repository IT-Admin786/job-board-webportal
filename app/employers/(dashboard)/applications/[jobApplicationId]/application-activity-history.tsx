"use client";

import { useQuery } from "@tanstack/react-query";
import { Dot, TriangleAlert } from "lucide-react";

import {
  Badge,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Skeleton,
} from "@/components/ui";

import { getEmployerApplicantActivities } from "@/lib/api";
import { APPLICANT_ACTIVITIES_PAGE_LIMIT, DateFormat } from "@/lib/constants";
import {
  getApplicantActivityDisplay,
  getFullName,
  safeDateFormat,
} from "@/lib/utils";

interface ApplicationActivityHistoryProps {
  jobApplicationId: string;
}

const SYSTEM_PERFORMER_LABEL = "System";

export function ApplicationActivityHistory({
  jobApplicationId,
}: ApplicationActivityHistoryProps) {
  const { data: response, isPending } = useQuery({
    queryKey: ["employer-applicant-activities", jobApplicationId],
    queryFn: () =>
      getEmployerApplicantActivities(jobApplicationId, {
        limit: String(APPLICANT_ACTIVITIES_PAGE_LIMIT),
      }),
  });

  const activities = response?.success === true ? response.data : undefined;

  const errorMessage =
    response !== undefined && !response.success
      ? "Activity history couldn't be loaded. Refresh the page to try again."
      : undefined;

  return (
    <Card
      as="section"
      padded="md"
      raised
      aria-labelledby="activity-history-heading"
    >
      <CardHeader className="mb-4">
        <CardTitle id="activity-history-heading" className="text-heading-sm">
          Activity History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isPending && <Skeleton className="h-24 w-full rounded-lg" />}

        {errorMessage !== undefined && (
          <p
            role="alert"
            className="flex items-center justify-center gap-2 text-body-md"
          >
            <TriangleAlert size={20} />
            {errorMessage}
          </p>
        )}

        {activities?.length === 0 && (
          <p className="text-body-sm text-muted-foreground">
            No activity recorded yet.
          </p>
        )}

        {activities !== undefined && activities.length > 0 && (
          <ol className="flex flex-col" role="list">
            {activities.map((activity) => {
              const { icon: Icon, tone } =
                getApplicantActivityDisplay(activity);
              const performerName =
                activity.performer != null
                  ? getFullName(
                      activity.performer.firstName,
                      activity.performer.lastName,
                    )
                  : SYSTEM_PERFORMER_LABEL;

              return (
                <li
                  key={activity.jobApplicationActivityId}
                  className="relative border-l border-border pb-5 pl-6 last:border-transparent last:pb-0"
                >
                  <Badge
                    tone={tone}
                    className="absolute top-0 -left-2.5 size-5 justify-center rounded-full p-0"
                  >
                    <Icon className="size-3" aria-hidden="true" />
                  </Badge>
                  <p className="text-body-sm font-medium text-foreground">
                    {activity.description}
                  </p>
                  <p className="flex items-center text-caption text-muted-foreground">
                    {performerName}
                    <Dot className="size-4" aria-hidden="true" />
                    <time dateTime={activity.createdAt.toISOString()}>
                      {safeDateFormat(activity.createdAt, DateFormat.DATE_TIME)}
                    </time>
                  </p>
                </li>
              );
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
