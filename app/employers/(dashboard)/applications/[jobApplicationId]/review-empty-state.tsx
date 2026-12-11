import { Inbox, LucideIcon } from "lucide-react";

import { Button } from "@/components/ui";

import { ReviewAction } from "@/lib/types";

interface ReviewEmptyStateProps {
  title: string;
  description: string;
  icon?: LucideIcon;
  eyebrow?: string;
  actions?: ReviewAction[];
}

export function ReviewEmptyState({
  title,
  description,
  icon: Icon = Inbox,
  eyebrow,
  actions = [],
}: ReviewEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-primary-subtle text-primary">
        <Icon className="size-6" aria-hidden="true" />
      </span>
      {eyebrow && (
        <p className="text-body-sm font-semibold text-primary">{eyebrow}</p>
      )}
      <h2 className="text-heading-sm font-semibold text-foreground">{title}</h2>
      <p className="max-w-md text-body-sm text-muted-foreground">
        {description}
      </p>
      {actions.length > 0 && (
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          {actions.map((action, index) => (
            <Button
              key={action.label}
              size="sm"
              variant={index === 0 ? "primary" : "secondary"}
              onClick={action.onClick}
            >
              {action.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
