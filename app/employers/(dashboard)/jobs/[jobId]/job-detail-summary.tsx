import { DetailRow } from "@/components/common";
import { JobStatusBadge } from "@/components/employer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { DateFormat, FALLBACK_VALUE } from "@/lib/constants";
import { ApiEmployerJobDetail } from "@/lib/schemas";
import {
  capitalize,
  formatMoneyRange,
  formatPayCycleSuffix,
  getAddressLabel,
  isJobVerificationPending,
  removeDelimiters,
  safeDateFormat,
} from "@/lib/utils";

interface JobDetailSummaryProps {
  job: ApiEmployerJobDetail;
}

const toLabel = (value: string | null | undefined) =>
  value ? capitalize(removeDelimiters(value)) : FALLBACK_VALUE;

export function JobDetailSummary({ job }: JobDetailSummaryProps) {
  const hasPay = job.minPay != null || job.maxPay != null;
  const pay = hasPay
    ? `${formatMoneyRange(job.minPay, job.maxPay)}${formatPayCycleSuffix(job.paymentCycle)}`
    : FALLBACK_VALUE;

  const rows = [
    {
      label: "Status",
      value: (
        <JobStatusBadge
          status={job.status}
          isVerificationPending={isJobVerificationPending(job)}
        />
      ),
    },
    { label: "Category", value: job.category?.name ?? FALLBACK_VALUE },
    { label: "Job Profile", value: job.profile?.name ?? FALLBACK_VALUE },
    { label: "Employment Type", value: toLabel(job.contractType) },
    { label: "Work Mode", value: toLabel(job.locationType) },
    {
      label: "Pay",
      value: job.doNotDisclosePay && hasPay ? `${pay} (hidden)` : pay,
    },
    { label: "Openings", value: job.noOfPositions ?? FALLBACK_VALUE },
    { label: "Expected Hours", value: job.expectedHours ?? FALLBACK_VALUE },
    {
      label: "Posted",
      value: safeDateFormat(job.postedOn, DateFormat.DATE),
    },
    {
      label: "Expires",
      value: safeDateFormat(job.expiresAt, DateFormat.DATE),
    },
  ];

  return (
    <Card as="section" raised aria-labelledby="job-summary-heading">
      <CardHeader className="mb-2">
        <CardTitle
          id="job-summary-heading"
          className="text-label-sm text-muted-foreground uppercase"
        >
          Job Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="flex flex-col">
          {rows.map(({ label, value }) => (
            <DetailRow key={label} label={label} value={value} />
          ))}
        </dl>
        {job.address && (
          <dl className="mt-3 border-t border-border-subtle pt-3">
            <DetailRow
              label="Address"
              value={getAddressLabel(job.address)}
              className="flex-col items-start gap-1"
              valueClassName="text-left"
            />
          </dl>
        )}
      </CardContent>
    </Card>
  );
}
