import { Badge } from "@/components/ui";

import { CANDIDATE_APPLICATION_STATUS_DISPLAY } from "@/lib/constants";
import { CandidateApplicationStatus } from "@/lib/types";

interface CandidateApplicationStatusBadgeProps {
  status: CandidateApplicationStatus;
}

export function CandidateApplicationStatusBadge({
  status,
}: CandidateApplicationStatusBadgeProps) {
  const {
    label,
    tone,
    icon: Icon,
  } = CANDIDATE_APPLICATION_STATUS_DISPLAY[status];

  return (
    <Badge
      tone={tone}
      icon={<Icon className="size-3.5" aria-hidden="true" />}
      className="rounded-full px-3 py-1 text-body-sm font-medium"
    >
      {label}
    </Badge>
  );
}
