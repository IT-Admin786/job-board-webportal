import {
  FALLBACK_VALUE,
  NOT_PROVIDED_LABEL,
  PREFERRED_CONTACT_METHOD_LABELS,
} from "@/lib/constants";
import { ApiApplicantDetails } from "@/lib/schemas";
import { getYesNoLabel, pluralize } from "@/lib/utils";
import { CandidateSectionCard } from "./candidate-section-card";

interface CandidateProfessionalSummaryProps {
  application: ApiApplicantDetails;
}

export function CandidateProfessionalSummary({
  application,
}: CandidateProfessionalSummaryProps) {
  const address = [
    application.city,
    application.state,
    application.country,
    application.postalCode,
  ]
    .filter(Boolean)
    .join(", ");

  const rows = [
    {
      label: "Relevant experience",
      value:
        application.yearsOfExperience == null
          ? NOT_PROVIDED_LABEL
          : pluralize({
              length: application.yearsOfExperience,
              singular: "year",
              plural: "years",
              empty: "Less than a year",
              showCount: true,
            }),
    },
    { label: "Key skills", value: NOT_PROVIDED_LABEL },
    {
      label: "Work authorization",
      value:
        application.isAuthorizedToWork == null
          ? NOT_PROVIDED_LABEL
          : application.isAuthorizedToWork
            ? "Authorized to work"
            : "Not authorized to work",
    },
    {
      label: "Willing to relocate",
      value: getYesNoLabel(application.willingToRelocate),
    },
    { label: "Availability", value: NOT_PROVIDED_LABEL },
    { label: "Work-mode preference", value: NOT_PROVIDED_LABEL },
    { label: "Salary expectation", value: NOT_PROVIDED_LABEL },
    { label: "Address", value: address || FALLBACK_VALUE },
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
    <CandidateSectionCard title="Professional Summary" isCollapsibleOnMobile>
      <p className="mb-4 text-body-sm text-muted-foreground">
        No professional summary provided.
      </p>
      <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {rows.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-caption text-muted-foreground">{label}</dt>
            <dd className="text-body-sm font-medium text-foreground">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      {application.remark && (
        <div className="mt-4 border-t border-border-subtle pt-4">
          <p className="text-caption text-muted-foreground">Remark</p>
          <p className="text-body-sm text-foreground">{application.remark}</p>
        </div>
      )}
    </CandidateSectionCard>
  );
}
