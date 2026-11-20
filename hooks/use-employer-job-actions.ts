"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, Pencil, ScanEye, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { toast } from "sonner";

import { updateEmployerJob } from "@/lib/api";
import {
  DEFAULT_API_ERROR_MESSAGE,
  JOB_STATUS_TRANSITIONS,
} from "@/lib/constants";
import {
  ActionOption,
  EmployerJobActionTarget,
  JobStatusEnum,
  JobStatusTransition,
  UseEmployerJobActionsOptions,
} from "@/lib/types";
import {
  getApiMessage,
  getEmployerEditJobLink,
  getEmployerJobApplicationsLink,
  getEmployerJobDetailLink,
  getEmployerJobPreviewLink,
  getJobDetailLink,
} from "@/lib/utils";

interface StatusChange {
  job: EmployerJobActionTarget;
  transition: JobStatusTransition;
}

const EMPLOYER_JOB_QUERY_KEYS = [
  ["employer-jobs"],
  ["employer-job"],
  ["employer-job-performance"],
  ["employer-dashboard-summary"],
];

/**
 * Row actions for one of the employer's jobs, and the confirmation state for
 * the destructive status changes among them.
 */
export function useEmployerJobActions({
  showNavigationActions = true,
}: UseEmployerJobActionsOptions = {}) {
  const [pendingChange, setPendingChange] = useState<StatusChange>();

  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: changeStatus, isPending: isChangingStatus } = useMutation({
    mutationFn: async ({ job, transition }: StatusChange) => {
      const response = await updateEmployerJob(job.jobId, {
        status: transition.status,
      });

      if (!response.success) {
        throw new Error(getApiMessage(response) || DEFAULT_API_ERROR_MESSAGE);
      }

      return response;
    },
    onSuccess: (response) => {
      toast.success(getApiMessage(response));
      setPendingChange(undefined);
      EMPLOYER_JOB_QUERY_KEYS.forEach((queryKey) =>
        queryClient.invalidateQueries({ queryKey }),
      );
    },
    onError: (error) => toast.error(error.message),
  });

  const getActions = useCallback(
    (job: EmployerJobActionTarget): ActionOption[] => {
      const transitions = job.status ? JOB_STATUS_TRANSITIONS[job.status] : [];
      const isLive = job.status === JobStatusEnum.OPEN;
      const navigationActions: ActionOption[] = showNavigationActions
        ? [
            {
              label: "View Job",
              icon: Eye,
              onClick: () => router.push(getEmployerJobDetailLink(job.jobId)),
            },
            {
              label: isLive ? "Live View" : "Preview Job",
              icon: ScanEye,
              onClick: () =>
                router.push(
                  isLive
                    ? getJobDetailLink(job.slug)
                    : getEmployerJobPreviewLink(job.jobId),
                ),
            },
            {
              label: "View Applicants",
              icon: Users,
              onClick: () =>
                router.push(getEmployerJobApplicationsLink(job.jobId)),
            },
          ]
        : [];
      const editActions: ActionOption[] =
        job.status === JobStatusEnum.PENDING
          ? [
              {
                label: "Edit Job",
                icon: Pencil,
                onClick: () => router.push(getEmployerEditJobLink(job.jobId)),
              },
            ]
          : [];

      return [
        ...navigationActions,
        ...editActions,
        ...transitions.map<ActionOption>((transition) => ({
          label: transition.label,
          icon: transition.icon,
          variant: transition.isDestructive ? "destructive" : "default",
          disabled: isChangingStatus,
          onClick: () =>
            transition.isDestructive
              ? setPendingChange({ job, transition })
              : changeStatus({ job, transition }),
        })),
      ];
    },
    [router, changeStatus, isChangingStatus, showNavigationActions],
  );

  return {
    getActions,
    confirmModalProps: {
      isOpen: Boolean(pendingChange),
      onClose: () => setPendingChange(undefined),
      variant: "destructive" as const,
      title: `${pendingChange?.transition.label ?? "Change status"}?`,
      description: `"${pendingChange?.job.title}" will stop accepting applications. You can reopen it later.`,
      confirmLabel: pendingChange?.transition.label,
      isLoading: isChangingStatus,
      onConfirm: () => pendingChange && changeStatus(pendingChange),
    },
  };
}
