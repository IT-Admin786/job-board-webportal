import { DetailRow } from "@/components/common";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import { DateFormat, FALLBACK_VALUE } from "@/lib/constants";
import { ApiEmployerJobDetail } from "@/lib/schemas";
import {
  capitalize,
  formatMoneyRange,
  formatPayCycleSuffix,
  safeDateFormat,
} from "@/lib/utils";

interface JobDetailSummaryProps {
  job: ApiEmployerJobDetail;
}

export function JobDetailSummary({ job }: JobDetailSummaryProps) {
  const hasPay = job.minPay != null || job.maxPay != null;
  const pay = hasPay
    ? `${formatMoneyRange(job.minPay, job.maxPay)}${formatPayCycleSuffix(job.showPayBy)}`
    : FALLBACK_VALUE;

  const rows = [
    {
      label: "Pay",
      value: job.doNotDisclosePay && hasPay ? `${pay} (hidden)` : pay,
    },
    {
      label: "Payment Cycle",
      value: job.paymentCycle ? capitalize(job.paymentCycle) : FALLBACK_VALUE,
    },
    { label: "Openings", value: job.noOfPositions ?? FALLBACK_VALUE },
    {
      label: "Expected Hours",
      value:
        job.expectedHours != null
          ? `${job.expectedHours} hrs/week`
          : FALLBACK_VALUE,
    },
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
        <CardTitle id="job-summary-heading" as="h2" size="md">
          Job Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="flex flex-col">
          {rows.map(({ label, value }) => (
            <DetailRow key={label} label={label} value={value} />
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}
