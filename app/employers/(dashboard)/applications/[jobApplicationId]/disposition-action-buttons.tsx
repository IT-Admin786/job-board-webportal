import { Button } from "@/components/ui";

import {
  APPLICANT_STAGE_ACTION_ICONS,
  APPLICANT_STAGE_ACTION_LABELS,
  APPLICANT_STAGE_ACTIONS,
} from "@/lib/constants";
import { JobApplicationStatusEnum } from "@/lib/types";
import { cn } from "@/lib/utils";

interface DispositionActionButtonsProps {
  status: JobApplicationStatusEnum;
  pendingStatus?: JobApplicationStatusEnum;
  onAction: (status: JobApplicationStatusEnum) => void;
  className?: string;
}

export function DispositionActionButtons({
  status,
  pendingStatus,
  onAction,
  className,
}: DispositionActionButtonsProps) {
  const actions = APPLICANT_STAGE_ACTIONS[status] ?? [];

  return (
    <div className={cn("flex gap-2", className)}>
      {actions.map((target, index) => {
        const Icon = APPLICANT_STAGE_ACTION_ICONS[target];
        const isReject = target === JobApplicationStatusEnum.REJECTED;

        return (
          <Button
            key={target}
            size="sm"
            variant={
              isReject
                ? "danger-outline"
                : index === 0
                  ? "primary"
                  : "secondary"
            }
            leadingIcon={<Icon className="size-4" aria-hidden="true" />}
            loading={pendingStatus === target && !isReject}
            disabled={Boolean(pendingStatus)}
            onClick={() => onAction(target)}
          >
            {APPLICANT_STAGE_ACTION_LABELS[target]}
          </Button>
        );
      })}
    </div>
  );
}
