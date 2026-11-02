import { Badge } from "@/components/ui";

import {
  APPLICATION_STATUS_LABELS,
  APPLICATION_STATUS_TONE,
  FALLBACK_VALUE,
} from "@/lib/constants";
import { JobApplicationStatusEnum } from "@/lib/types";

interface ApplicationStatusBadgeProps {
  status?: JobApplicationStatusEnum | null;
}

export function ApplicationStatusBadge({
  status,
}: ApplicationStatusBadgeProps) {
  if (!status) return FALLBACK_VALUE;

  return (
    <Badge tone={APPLICATION_STATUS_TONE[status]}>
      {APPLICATION_STATUS_LABELS[status]}
    </Badge>
  );
}
