import { Badge } from "@/components/ui";

import {
  FALLBACK_VALUE,
  JOB_STATUS_LABELS,
  JOB_STATUS_TONE,
} from "@/lib/constants";
import { JobStatusEnum } from "@/lib/types";

interface JobStatusBadgeProps {
  status?: JobStatusEnum | null;
}

export function JobStatusBadge({ status }: JobStatusBadgeProps) {
  if (!status) return FALLBACK_VALUE;

  return (
    <Badge tone={JOB_STATUS_TONE[status]}>{JOB_STATUS_LABELS[status]}</Badge>
  );
}
