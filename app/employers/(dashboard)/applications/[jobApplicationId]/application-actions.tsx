"use client";

import { ArrowRight, RefreshCcw } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CommonSelect } from "@/components/common";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui";

import {
  ACTION_NOT_AVAILABLE_MESSAGE,
  APPLICATION_STAGE_OPTIONS,
  APPLICATION_STATUS_LABELS,
  DateFormat,
  NEXT_APPLICATION_STATUS,
  UNASSIGNED_LABEL,
} from "@/lib/constants";
import { ApiApplicantDetails, jobApplicationStatusSchema } from "@/lib/schemas";
import { getFullName, safeDateFormat } from "@/lib/utils";

interface ApplicationActionsProps {
  application: ApiApplicantDetails;
}

const notAvailableYet = () => toast.info(ACTION_NOT_AVAILABLE_MESSAGE);

export function ApplicationActions({ application }: ApplicationActionsProps) {
  const currentStatus = application.status ?? undefined;
  const [targetStatus, setTargetStatus] = useState(
    currentStatus && (NEXT_APPLICATION_STATUS[currentStatus] ?? currentStatus),
  );
  const reviewer = application.reviewer;

  const facts = [
    {
      label: "Applied:",
      value: safeDateFormat(application.appliedAt, DateFormat.DATE),
    },
    {
      label: "Reviewed:",
      value: safeDateFormat(application.reviewedAt, DateFormat.DATE),
    },
  ];

  return (
    <Card
      as="section"
      padded="md"
      raised
      aria-labelledby="move-to-stage-heading"
    >
      <CardHeader className="mb-4">
        <CardTitle
          id="move-to-stage-heading"
          className="text-label-sm text-muted-foreground uppercase"
        >
          Move to Stage
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <CommonSelect
          options={APPLICATION_STAGE_OPTIONS}
          value={targetStatus}
          onValueChange={(value) => {
            const { data } = jobApplicationStatusSchema.safeParse(value);
            if (data) setTargetStatus(data);
          }}
          aria-label="Move to stage"
          className="w-full"
        />
        {targetStatus && (
          <Button
            fullWidth
            trailingIcon={<ArrowRight className="size-4" />}
            disabled={targetStatus === currentStatus}
            onClick={notAvailableYet}
          >
            Move to {APPLICATION_STATUS_LABELS[targetStatus]}
          </Button>
        )}

        <div className="flex flex-col gap-2 border-t border-border-subtle pt-4">
          <Button variant="secondary" fullWidth onClick={notAvailableYet}>
            Message Candidate
          </Button>
          <Button
            variant="transparent"
            fullWidth
            className="text-destructive"
            onClick={notAvailableYet}
          >
            Reject Applicant
          </Button>
        </div>

        <dl className="flex flex-col gap-2 border-t border-border-subtle pt-4 text-body-sm">
          {facts.map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-foreground">{value}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Assigned:</dt>
            <dd className="flex items-center gap-1 text-foreground">
              {reviewer
                ? getFullName(reviewer.firstName, reviewer.lastName)
                : UNASSIGNED_LABEL}
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="link"
                    size="sm"
                    aria-label="Reassign reviewer"
                    onClick={notAvailableYet}
                  >
                    <RefreshCcw size={14} />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  {reviewer ? "Reassign" : "Assign"} reviewer
                </TooltipContent>
              </Tooltip>
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
