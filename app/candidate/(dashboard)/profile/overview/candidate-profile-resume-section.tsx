"use client";

import type { ApiContactDocument } from "@/lib/schemas";
import { useContactResume } from "@/hooks";
import { CandidateProfileResumeCard } from "./candidate-profile-resume-card";

interface CandidateProfileResumeSectionProps {
  documentsPromise: Promise<ApiPaginationResponse<ApiContactDocument[]>>;
}

export function CandidateProfileResumeSection({
  documentsPromise,
}: CandidateProfileResumeSectionProps) {
  const { resume, isLoading, isError } = useContactResume(documentsPromise);

  return (
    <CandidateProfileResumeCard
      resume={resume}
      isLoading={isLoading}
      isError={isError}
    />
  );
}
