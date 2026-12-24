import { Plus } from "lucide-react";

import { Button } from "@/components/ui";

import { FALLBACK_VALUE } from "@/lib/constants";
import type { ProfileFact } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProfileFactAddProps {
  /** Opens the form; a missing fact with an `addLabel` shows a button for it. Leave out for read-only facts. */
  onAdd?: () => void;
  isAddDisabled?: boolean;
}

interface ProfileFactValueProps extends ProfileFactAddProps {
  fact: ProfileFact;
}

function ProfileFactValue({
  fact: { value, href, addLabel },
  onAdd,
  isAddDisabled,
}: ProfileFactValueProps) {
  if (value !== undefined) {
    return href === undefined ? (
      value
    ) : (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        {value}
      </a>
    );
  }

  if (addLabel === undefined || onAdd === undefined) {
    return FALLBACK_VALUE;
  }

  return (
    <Button
      variant="link"
      size="sm"
      className="h-auto px-0"
      leadingIcon={<Plus className="size-4" aria-hidden="true" />}
      disabled={isAddDisabled}
      onClick={onAdd}
    >
      {addLabel}
    </Button>
  );
}

interface ProfileFactListProps extends ProfileFactAddProps {
  facts: ProfileFact[];
  /** Overrides the columns, such as one column in a narrow card. */
  className?: string;
}

export function ProfileFactList({
  facts,
  className,
  ...addProps
}: ProfileFactListProps) {
  return (
    <dl className={cn("grid gap-4 sm:grid-cols-2 xl:grid-cols-3", className)}>
      {facts.map((fact) => (
        <div key={fact.label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-caption font-medium tracking-wide text-muted-foreground uppercase">
            {fact.label}
          </dt>
          <dd className="text-body-sm wrap-break-word text-foreground">
            <ProfileFactValue fact={fact} {...addProps} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
