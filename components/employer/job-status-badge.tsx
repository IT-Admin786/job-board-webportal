import { Badge } from "@/components/ui";

import {
  FALLBACK_VALUE,
  JOB_STATUS_LABELS,
  JOB_STATUS_TONE,
} from "@/lib/constants";
import { JobStatusEnum } from "@/lib/types";

interface JobStatusBadgeProps {
  status?: JobStatusEnum | null;
  /** Shown instead of the status while the job's school awaits verification. */
  isVerificationPending?: boolean;
}

export function JobStatusBadge({
  status,
  isVerificationPending,
}: JobStatusBadgeProps) {
  if (isVerificationPending) {
    return <Badge tone="warning">Verification Pending</Badge>;
  }

  if (!status) return FALLBACK_VALUE;

  return (
    <Badge tone={JOB_STATUS_TONE[status]}>{JOB_STATUS_LABELS[status]}</Badge>
  );
}
