"use client";

import { MoreHorizontal } from "lucide-react";
import { useId } from "react";
import { toast } from "sonner";

import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Switch,
} from "@/components/ui";

import {
  ACTION_NOT_AVAILABLE_MESSAGE,
  APPLICANT_REVIEW_STAGES,
  APPLICATION_STATUS_LABELS,
  UPCOMING_APPLICANT_ACTIONS,
} from "@/lib/constants";
import { JobApplicationStatusEnum } from "@/lib/types";
import { DispositionActionButtons } from "./disposition-action-buttons";

interface ReviewDispositionBarProps {
  applicantName: string;
  status: JobApplicationStatusEnum;
  pendingStatus?: JobApplicationStatusEnum;
  isAutoAdvance: boolean;
  isAutoAdvanceDisabled: boolean;
  onAutoAdvanceChange: (value: boolean) => void;
  onAction: (status: JobApplicationStatusEnum) => void;
}

export function ReviewDispositionBar({
  applicantName,
  status,
  pendingStatus,
  isAutoAdvance,
  isAutoAdvanceDisabled,
  onAutoAdvanceChange,
  onAction,
}: ReviewDispositionBarProps) {
  const switchId = useId();
  const otherStages = APPLICANT_REVIEW_STAGES.filter(
    (stage) => stage !== status,
  );

  return (
    <div
      role="region"
      aria-label={`Decisions for ${applicantName}`}
      className="safe-area-bottom fixed inset-x-0 bottom-0 z-30 border-t border-border bg-card px-4 pt-3 shadow-lg md:static md:z-auto md:rounded-xl md:border md:p-3 md:shadow-none"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2">
          <Switch
            id={switchId}
            checked={isAutoAdvance}
            disabled={isAutoAdvanceDisabled}
            onCheckedChange={onAutoAdvanceChange}
          />
          <label htmlFor={switchId} className="text-body-sm text-foreground">
            After a decision:{" "}
            <span className="font-medium">Open next applicant</span>
          </label>
        </div>
        <div className="flex items-center gap-2">
          <DispositionActionButtons
            status={status}
            pendingStatus={pendingStatus}
            onAction={onAction}
            className="flex-1 *:flex-1 md:flex-none md:*:flex-none"
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label={`More actions for ${applicantName}`}
                disabled={Boolean(pendingStatus)}
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" side="top">
              <DropdownMenuLabel>Move to stage</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {otherStages.map((stage) => (
                <DropdownMenuItem
                  key={stage}
                  onSelect={() => onAction(stage)}
                  className="cursor-pointer"
                >
                  {APPLICATION_STATUS_LABELS[stage]}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              {UPCOMING_APPLICANT_ACTIONS.map((label) => (
                <DropdownMenuItem
                  key={label}
                  onSelect={() => toast.info(ACTION_NOT_AVAILABLE_MESSAGE)}
                  className="cursor-pointer"
                >
                  {label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
