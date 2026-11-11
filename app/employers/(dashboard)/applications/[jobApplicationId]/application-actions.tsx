"use client";

import { useQueryClient } from "@tanstack/react-query";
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

import { updateEmployerApplicantStatus } from "@/lib/api";
import {
  APPLICATION_STAGE_OPTIONS,
  APPLICATION_STATUS_LABELS,
  DateFormat,
  DEFAULT_API_ERROR_MESSAGE,
  NEXT_APPLICATION_STATUS,
} from "@/lib/constants";
import { ApiApplicantDetails, jobApplicationStatusSchema } from "@/lib/schemas";
import { JobApplicationStatusEnum } from "@/lib/types";
import { safeDateFormat } from "@/lib/utils";

interface ApplicationActionsProps {
  application: ApiApplicantDetails;
}

export function ApplicationActions({ application }: ApplicationActionsProps) {
  const currentStatus = application.status ?? undefined;
  const [targetStatus, setTargetStatus] = useState(
    currentStatus && (NEXT_APPLICATION_STATUS[currentStatus] ?? currentStatus),
  );
  const [updatingStatus, setUpdatingStatus] =
    useState<JobApplicationStatusEnum>();
  const queryClient = useQueryClient();
  const { jobApplicationId } = application;

  const updateStatus = async (status: JobApplicationStatusEnum) => {
    setUpdatingStatus(status);
    const response = await updateEmployerApplicantStatus(jobApplicationId, {
      status,
    });
    setUpdatingStatus(undefined);

    if (!response.success) {
      toast.error(response.message || DEFAULT_API_ERROR_MESSAGE);
      return;
    }

    const statusLabel = APPLICATION_STATUS_LABELS[status];

    switch (status) {
      case JobApplicationStatusEnum.HIRED:
        toast.success(`Applicant has been hired!`);
        break;
      case JobApplicationStatusEnum.REJECTED:
        toast.info(`Application marked as Rejected`);
        break;
      case JobApplicationStatusEnum.APPLIED:
        toast.info(`Application moved to Applied`);
        break;
      default:
        toast.success(`Application marked as ${statusLabel}`);
        break;
    }

    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: ["employer-applicant-details", jobApplicationId],
      }),
      queryClient.invalidateQueries({
        queryKey: ["employer-applicant-activities", jobApplicationId],
      }),
      queryClient.invalidateQueries({ queryKey: ["employer-applications"] }),
    ]);
  };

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
            disabled={targetStatus === currentStatus || Boolean(updatingStatus)}
            loading={updatingStatus === targetStatus}
            onClick={() => updateStatus(targetStatus)}
          >
            Move to {APPLICATION_STATUS_LABELS[targetStatus]}
          </Button>
        )}

        <dl className="flex flex-col gap-2 border-t border-border-subtle pt-4 text-body-sm">
          {facts.map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
