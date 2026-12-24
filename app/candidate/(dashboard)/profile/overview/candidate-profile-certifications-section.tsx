"use client";

import { Award } from "lucide-react";

import { ProfileRecordsSection } from "@/components/profile";

import type { ApiCandidateCertification } from "@/lib/schemas";
import { getCertificationSummary, hasText } from "@/lib/utils";
import { CandidateCertificationForm } from "./candidate-certification-form";

interface CandidateProfileCertificationsSectionProps {
  certifications: ApiCandidateCertification[];
}

export function CandidateProfileCertificationsSection({
  certifications,
}: CandidateProfileCertificationsSectionProps) {
  return (
    <ProfileRecordsSection
      title="Certifications"
      recordName="certification"
      emptyState={{
        icon: Award,
        description:
          "Add your teaching certifications and licenses to stand out.",
        actionLabel: "Add Certification",
      }}
      records={certifications}
      getRecordId={({ contactCertificationId }) => contactCertificationId}
      getRecordTitle={({ certificationArea }) => certificationArea}
      renderRecordDetails={(certification) => {
        const summary = getCertificationSummary(certification);

        return (
          <>
            {hasText(summary) && (
              <p className="text-body-sm text-muted-foreground">{summary}</p>
            )}
            {hasText(certification.certificateId) && (
              <p className="text-body-sm text-muted-foreground">
                Credential:{" "}
                <span className="text-foreground">
                  {certification.certificateId}
                </span>
              </p>
            )}
          </>
        );
      }}
      renderForm={(certification, formProps) => (
        <CandidateCertificationForm
          certification={certification}
          {...formProps}
        />
      )}
    />
  );
}
