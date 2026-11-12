import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui";

import {
  FALLBACK_VALUE,
  PREFERRED_CONTACT_METHOD_LABELS,
} from "@/lib/constants";
import { ApiApplicantDetails } from "@/lib/schemas";
import { getYesNoLabel } from "@/lib/utils";

interface ApplicationInfoProps {
  application: ApiApplicantDetails;
}

export function ApplicationInfo({ application }: ApplicationInfoProps) {
  const address = [
    application.city,
    application.state,
    application.country,
    application.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  const details = [
    { label: "Address", value: address || FALLBACK_VALUE },
    {
      label: "Authorized to work",
      value: getYesNoLabel(application.isAuthorizedToWork),
    },
    {
      label: "Willing to relocate",
      value: getYesNoLabel(application.willingToRelocate),
    },
    {
      label: "Preferred contact",
      value: application.preferredContactMethod
        ? PREFERRED_CONTACT_METHOD_LABELS[application.preferredContactMethod]
        : FALLBACK_VALUE,
    },
    {
      label: "Referral source",
      value: application.referralSource || FALLBACK_VALUE,
    },
  ];

  return (
    <Card
      as="section"
      padded="md"
      raised
      aria-labelledby="application-info-heading"
    >
      <CardHeader className="mb-4">
        <CardTitle id="application-info-heading" className="text-heading-sm">
          Application Details
        </CardTitle>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-4 text-body-sm sm:grid-cols-2">
          {details.map(({ label, value }) => (
            <div key={label} className="flex flex-col gap-0.5">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium text-foreground">{value}</dd>
            </div>
          ))}
        </dl>

        {application.remark && (
          <div className="mt-5 border-t border-border-subtle pt-4">
            <p className="text-body-sm text-muted-foreground">Remark</p>
            <p className="text-body-sm text-foreground">{application.remark}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
