import { Skeleton } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import { ApiApplicantCertification } from "@/lib/schemas";
import { safeDateFormat } from "@/lib/utils";
import { CandidateSectionCard } from "./candidate-section-card";

interface CandidateCertificationsProps {
  certifications: ApiApplicantCertification[];
  isLoading: boolean;
  isError: boolean;
}

export function CandidateCertifications({
  certifications,
  isLoading,
  isError,
}: CandidateCertificationsProps) {
  return (
    <CandidateSectionCard title="Certifications" isCollapsibleOnMobile>
      {isLoading ? (
        <Skeleton className="h-12 w-full" />
      ) : isError ? (
        <p className="text-body-sm text-destructive">
          Certifications couldn&apos;t be loaded. Refresh the page to try again.
        </p>
      ) : certifications.length === 0 ? (
        <p className="text-body-sm text-muted-foreground">
          No certifications listed.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {certifications.map((certification) => (
            <li
              key={certification.jobCertificationId}
              className="wrap-break-word"
            >
              <p className="text-body-md font-semibold text-foreground">
                {certification.certificationArea}
              </p>
              <p className="text-body-sm text-muted-foreground">
                {[
                  certification.certificationAreaType,
                  certification.issueDate &&
                    `Issued ${safeDateFormat(certification.issueDate, DateFormat.MONTH_YEAR)}`,
                  certification.doesNotExpire || !certification.expirationDate
                    ? "No expiration"
                    : `Expires ${safeDateFormat(certification.expirationDate, DateFormat.MONTH_YEAR)}`,
                ]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              {certification.certificateId && (
                <p className="text-body-sm text-foreground">
                  <span className="text-muted-foreground">Credential: </span>
                  {certification.certificateId}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </CandidateSectionCard>
  );
}
