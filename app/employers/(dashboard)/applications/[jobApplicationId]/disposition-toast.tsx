"use client";

import { CircleAlert, CircleCheck, X } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui";

import { DISPOSITION_TOAST_DURATION_MS } from "@/lib/constants";
import { DispositionToastTone, ReviewAction } from "@/lib/types";
import { cn } from "@/lib/utils";

interface DispositionToastProps {
  toastId: string | number;
  tone: DispositionToastTone;
  title: string;
  description?: string;
  actions: ReviewAction[];
}

function DispositionToast({
  toastId,
  tone,
  title,
  description,
  actions,
}: DispositionToastProps) {
  const Icon = tone === "success" ? CircleCheck : CircleAlert;

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "flex w-full gap-3 rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg sm:w-96",
        tone === "error" && "border-destructive",
      )}
    >
      <Icon
        aria-hidden="true"
        className={cn(
          "mt-0.5 size-5 shrink-0",
          tone === "success" ? "text-success" : "text-destructive",
        )}
      />
      <div className="flex flex-1 flex-col gap-2">
        <div>
          <p className="text-body-md font-semibold">{title}</p>
          {description && (
            <p className="text-body-sm text-muted-foreground">{description}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {actions.map((action, index) => (
            <Button
              key={action.label}
              size="sm"
              variant={index === 0 ? "secondary" : "tertiary"}
              onClick={() => {
                toast.dismiss(toastId);
                action.onClick();
              }}
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>
      <Button
        variant="tertiary"
        size="icon-xs"
        aria-label="Dismiss notification"
        onClick={() => toast.dismiss(toastId)}
      >
        <X className="size-4" />
      </Button>
    </div>
  );
}

interface ShowDispositionToastOptions {
  id?: string;
  tone: DispositionToastTone;
  title: string;
  description?: string;
  actions: ReviewAction[];
}

export function showDispositionToast({
  id,
  ...options
}: ShowDispositionToastOptions) {
  return toast.custom(
    (toastId) => <DispositionToast toastId={toastId} {...options} />,
    {
      id,
      duration:
        options.tone === "error" ? Infinity : DISPOSITION_TOAST_DURATION_MS,
    },
  );
}
