import { Plus } from "lucide-react";

import { Button } from "@/components/ui";

import { FALLBACK_VALUE } from "@/lib/constants";
import type { CandidateProfileFact } from "@/lib/types";

interface CandidateProfileFactAddProps {
  /** Opens the form; a missing fact with an `addLabel` shows a button for it. */
  onAdd: () => void;
  isAddDisabled: boolean;
}

interface CandidateProfileFactValueProps extends CandidateProfileFactAddProps {
  fact: CandidateProfileFact;
}

function CandidateProfileFactValue({
  fact: { value, href, addLabel },
  onAdd,
  isAddDisabled,
}: CandidateProfileFactValueProps) {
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

  if (addLabel === undefined) {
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

interface CandidateProfileFactListProps extends CandidateProfileFactAddProps {
  facts: CandidateProfileFact[];
}

export function CandidateProfileFactList({
  facts,
  ...addProps
}: CandidateProfileFactListProps) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {facts.map((fact) => (
        <div key={fact.label} className="flex min-w-0 flex-col gap-1">
          <dt className="text-caption font-medium tracking-wide text-muted-foreground uppercase">
            {fact.label}
          </dt>
          <dd className="text-body-sm wrap-break-word text-foreground">
            <CandidateProfileFactValue fact={fact} {...addProps} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
