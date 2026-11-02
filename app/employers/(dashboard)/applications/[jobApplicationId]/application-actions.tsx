"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { CommonSelect } from "@/components/common";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui";

import {
  ACTION_NOT_AVAILABLE_MESSAGE,
  APPLICATION_STAGE_OPTIONS,
  APPLICATION_STATUS_LABELS,
  DateFormat,
  NEXT_APPLICATION_STATUS,
  UNASSIGNED_LABEL,
} from "@/lib/constants";
import { jobApplicationStatusSchema } from "@/lib/schemas";
import { EmployerApplicationDetail } from "@/lib/types";
import { safeDateFormat } from "@/lib/utils";

interface ApplicationActionsProps {
  application: EmployerApplicationDetail;
}

const notAvailableYet = () => toast.info(ACTION_NOT_AVAILABLE_MESSAGE);

export function ApplicationActions({ application }: ApplicationActionsProps) {
  const [status, setStatus] = useState(application.status);
  const nextStatus = NEXT_APPLICATION_STATUS[status];

  const facts = [
    {
      label: "Applied:",
      value: safeDateFormat(application.appliedAt, DateFormat.DATE),
    },
    { label: "Source:", value: application.source },
  ];

  return (
    <Card as="section" raised aria-labelledby="move-to-stage-heading">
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
          value={status}
          onValueChange={(value) => {
            const { data } = jobApplicationStatusSchema.safeParse(value);
            if (data) setStatus(data);
          }}
          aria-label="Move to stage"
          className="w-full"
        />
        {nextStatus && (
          <Button
            fullWidth
            trailingIcon={<ArrowRight className="size-4" />}
            onClick={notAvailableYet}
          >
            Move to {APPLICATION_STATUS_LABELS[nextStatus]}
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
              {application.assignedTo ?? UNASSIGNED_LABEL}
              <Button variant="link" size="sm" onClick={notAvailableYet}>
                Reassign
              </Button>
            </dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}
