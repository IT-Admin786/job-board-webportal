import { CONTRACT_TYPE_TO_JOB_TYPE, LOCATION_TYPE_TO_WORK_MODE } from "@/lib/constants";
import type { ApiJob } from "@/lib/schemas/jobs";
import type { JobSummary } from "@/lib/types";
import { formatPostedLabel } from "./format";

/**
 * The public jobs list has no company/address relations joined yet, so
 * companyName/location are left blank here — JobCard hides them rather
 * than showing fake data.
 */
export function toJobSummary(job: ApiJob): JobSummary {
  const hidePay = job.doNotDisclosePay ?? false;

  return {
    id: job.jobId,
    title: job.title,
    companyName: "",
    location: { city: "", region: "" },
    jobType: job.contractType
      ? CONTRACT_TYPE_TO_JOB_TYPE[job.contractType]
      : "full-time",
    workMode: job.locationType
      ? LOCATION_TYPE_TO_WORK_MODE[job.locationType]
      : "onsite",
    salary: {
      min: hidePay ? 0 : (job.minPay ?? 0),
      max: hidePay ? 0 : (job.maxPay ?? 0),
      currency: "$",
      period: job.paymentCycle === "hourly" ? "hour" : "year",
    },
    postedLabel: formatPostedLabel(job.postedOn),
  };
}
