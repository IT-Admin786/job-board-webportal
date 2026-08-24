import type { JobDetail } from "@/lib/types";

export interface JobDetailScreenProps {
  job: JobDetail;
  /** Intended destination for the "Apply Now" control (no navigation here). */
  applyHref?: string;
  onToggleSave?: (_jobId: string) => void;
  onApply?: (_jobId: string) => void;
  onShare?: (_jobId: string) => void;
}
