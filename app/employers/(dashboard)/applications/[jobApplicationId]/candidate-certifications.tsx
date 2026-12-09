import { parseISO } from "date-fns";

import { Button, Skeleton } from "@/components/ui";

import { DateFormat } from "@/lib/constants";
import { ApiApplicantCertification } from "@/lib/schemas";
import { safeDateFormat } from "@/lib/utils";
import { CandidateSectionCard } from "./candidate-section-card";

interface CandidateCertificationsProps {
  certifications: ApiApplicantCertification[];
  isLoading: boolean;
  isError: boolean;
  isRetrying: boolean;
  onRetry: () => void;
  /** The documents list loaded but didn't include this applicant. */
  isUnavailable: boolean;
}

function formatMonthYear(date?: string | null) {
  return date
    ? safeDateFormat(parseISO(date), DateFormat.MONTH_YEAR, null)
    : null;
}

function getExpiryLabel({
  doesNotExpire,
  expirationDate,
}: ApiApplicantCertification) {
  if (doesNotExpire === true) return "No expiration";

  const expiresOn = formatMonthYear(expirationDate);
  return expiresOn && `Expires ${expiresOn}`;
}

export function CandidateCertifications({
  certifications,
  isLoading,
  isError,
  isRetrying,
  onRetry,
  isUnavailable,
}: CandidateCertificationsProps) {
  const renderContent = () => {
    if (isLoading) return <Skeleton className="h-12 w-full" />;

    if (isError) {
      return (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <p className="text-body-sm text-destructive">
            Certifications couldn&apos;t be loaded.
          </p>
          <Button
            size="sm"
            variant="ghost"
            loading={isRetrying}
            onClick={onRetry}
          >
            Try again
          </Button>
        </div>
      );
    }

    if (isUnavailable) {
      return (
        <p className="text-body-sm text-muted-foreground">
          Certifications aren&apos;t available for this applicant.
        </p>
      );
    }

    if (certifications.length === 0) {
      return (
        <p className="text-body-sm text-muted-foreground">
          No certifications listed.
        </p>
      );
    }

    return (
      <ul className="flex flex-col gap-3">
        {certifications.map((certification) => {
          const issuedOn = formatMonthYear(certification.issueDate);

          return (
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
                  issuedOn && `Issued ${issuedOn}`,
                  getExpiryLabel(certification),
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
          );
        })}
      </ul>
    );
  };

  return (
    <CandidateSectionCard title="Certifications">
      {renderContent()}
    </CandidateSectionCard>
  );
}
